import { ID, Query } from "appwrite";
import { databases, storage, isAppwriteConfigured } from "./appwrite.js";
import { APPWRITE_CONFIG } from "./config.js";
import { demoBooks } from "./demoData.js";

function hasDatabaseConfig() {
  return Boolean(
    isAppwriteConfigured &&
      APPWRITE_CONFIG.databaseId &&
      APPWRITE_CONFIG.booksId &&
      APPWRITE_CONFIG.listingsId
  );
}

function buildCoverUrl(fileId) {
  if (!fileId || !APPWRITE_CONFIG.storageId) return null;
  try {
    return storage.getFilePreview(APPWRITE_CONFIG.storageId, fileId).toString();
  } catch (error) {
    return null;
  }
}

function normalizeBook(book, listing) {
  return {
    id: book.$id,
    title: book.title || "Untitled",
    author: book.author || "Unknown",
    status: book.status || "draft",
    price: listing?.price ?? book.price ?? 0,
    currency: listing?.currency || book.currency || "GMD",
    format: book.format || "ebook",
    description: book.description || "",
    cover: book.title || "Untitled",
    coverUrl: buildCoverUrl(book.coverAssetId),
    creatorId: book.creatorId
  };
}

async function getListingForBook(bookId) {
  const listings = await databases.listDocuments(
    APPWRITE_CONFIG.databaseId,
    APPWRITE_CONFIG.listingsId,
    [Query.equal("bookId", bookId), Query.limit(1)]
  );
  return listings.documents[0] || null;
}

export async function listMarketplaceBooks() {
  if (!hasDatabaseConfig()) return demoBooks;

  const listings = await databases.listDocuments(
    APPWRITE_CONFIG.databaseId,
    APPWRITE_CONFIG.listingsId,
    [Query.equal("isVisible", true), Query.limit(50)]
  );

  const books = await Promise.all(
    listings.documents.map(async (listing) => {
      const book = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.booksId,
        listing.bookId
      );
      return normalizeBook(book, listing);
    })
  );

  return books.filter((book) => book.status === "approved");
}

export async function listCreatorBooks(creatorId) {
  if (!hasDatabaseConfig()) {
    return demoBooks.filter((book) => book.creatorId === creatorId);
  }

  const books = await databases.listDocuments(
    APPWRITE_CONFIG.databaseId,
    APPWRITE_CONFIG.booksId,
    [Query.equal("creatorId", creatorId), Query.limit(50)]
  );

  const normalized = await Promise.all(
    books.documents.map(async (book) => {
      const listing = await getListingForBook(book.$id);
      return normalizeBook(book, listing);
    })
  );

  return normalized;
}

export async function listLibraryBooks(userId) {
  if (!hasDatabaseConfig() || !APPWRITE_CONFIG.entitlementsId) return demoBooks;

  const entitlements = await databases.listDocuments(
    APPWRITE_CONFIG.databaseId,
    APPWRITE_CONFIG.entitlementsId,
    [Query.equal("userId", userId), Query.limit(100)]
  );

  if (!entitlements.documents.length) return [];

  const books = await Promise.all(
    entitlements.documents.map(async (entitlement) => {
      const book = await databases.getDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.booksId,
        entitlement.bookId
      );
      const listing = await getListingForBook(entitlement.bookId);
      return normalizeBook(book, listing);
    })
  );

  return books;
}

export async function getBookDetails(bookId) {
  if (!hasDatabaseConfig()) {
    const fallback = demoBooks.find((book) => book.id === bookId) || demoBooks[0];
    return { book: fallback, sections: [] };
  }

  const book = await databases.getDocument(
    APPWRITE_CONFIG.databaseId,
    APPWRITE_CONFIG.booksId,
    bookId
  );
  const listing = await getListingForBook(bookId);

  let sections = [];
  if (APPWRITE_CONFIG.sectionsId) {
    const sectionDocs = await databases.listDocuments(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.sectionsId,
      [Query.equal("bookId", bookId), Query.orderAsc("order"), Query.limit(200)]
    );
    sections = sectionDocs.documents;
  }

  return { book: normalizeBook(book, listing), sections };
}

async function uploadCover(coverFile) {
  if (!coverFile || !APPWRITE_CONFIG.storageId) return null;
  const file = await storage.createFile(APPWRITE_CONFIG.storageId, ID.unique(), coverFile);
  return file.$id;
}

export async function createBookDraft({
  title,
  description,
  price,
  format,
  creatorId,
  author,
  coverFile
}) {
  if (!hasDatabaseConfig()) {
    return { id: "demo_new", status: "draft" };
  }

  const coverAssetId = await uploadCover(coverFile);

  const book = await databases.createDocument(
    APPWRITE_CONFIG.databaseId,
    APPWRITE_CONFIG.booksId,
    ID.unique(),
    {
      title,
      description,
      format,
      author,
      status: "draft",
      creatorId,
      coverAssetId
    }
  );

  if (APPWRITE_CONFIG.listingsId) {
    await databases.createDocument(
      APPWRITE_CONFIG.databaseId,
      APPWRITE_CONFIG.listingsId,
      ID.unique(),
      {
        bookId: book.$id,
        price,
        currency: "GMD",
        isVisible: false
      }
    );
  }

  return { id: book.$id, status: book.status };
}

export async function updateBookDraft(bookId, payload, coverFile) {
  if (!hasDatabaseConfig()) return { id: bookId, status: "draft" };

  const updates = { ...payload };
  if (coverFile) {
    updates.coverAssetId = await uploadCover(coverFile);
  }

  const book = await databases.updateDocument(
    APPWRITE_CONFIG.databaseId,
    APPWRITE_CONFIG.booksId,
    bookId,
    updates
  );

  if (APPWRITE_CONFIG.listingsId && payload.price !== undefined) {
    const listing = await getListingForBook(bookId);
    if (listing) {
      await databases.updateDocument(
        APPWRITE_CONFIG.databaseId,
        APPWRITE_CONFIG.listingsId,
        listing.$id,
        { price: payload.price }
      );
    }
  }

  return { id: book.$id, status: book.status };
}

export async function submitForReview(bookId) {
  if (!hasDatabaseConfig()) return { id: bookId, status: "pending_review" };

  const book = await databases.updateDocument(
    APPWRITE_CONFIG.databaseId,
    APPWRITE_CONFIG.booksId,
    bookId,
    { status: "pending_review" }
  );

  return { id: book.$id, status: book.status };
}

export async function listPendingReviewBooks() {
  if (!hasDatabaseConfig()) {
    return [];
  }

  const books = await databases.listDocuments(
    APPWRITE_CONFIG.databaseId,
    APPWRITE_CONFIG.booksId,
    [Query.equal("status", "pending_review"), Query.limit(50)]
  );

  return books.documents.map((book) => ({
    id: book.$id,
    title: book.title || "Untitled",
    creator: book.author || book.creatorId || "Unknown",
    submitted: (book.$createdAt || "").slice(0, 10)
  }));
}
