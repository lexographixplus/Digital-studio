function AudioPlayer({ chapters }) {
  return (
    <div className="audio-player">
      <audio controls preload="metadata">
        <source src="" />
        Your browser does not support audio.
      </audio>
      {chapters.map((chapter) => (
        <div key={chapter.id} className="audio-track">
          <div>
            <strong>{chapter.title}</strong>
          </div>
          <span>{chapter.duration}</span>
        </div>
      ))}
    </div>
  );
}

export default AudioPlayer;
