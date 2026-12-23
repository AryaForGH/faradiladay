import { useRef, useState } from 'react'
import { ExternalLink, Headphones, Heart, Music2, Pause, Play, Volume2 } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'

export default function MusicPlayer() {
  const player = useRef(null)
  const [playing, setPlaying] = useState(false)

  const togglePlayback = () => {
    const frame = player.current
    if (!frame?.contentWindow) return
    const command = playing ? 'pauseVideo' : 'playVideo'
    frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: command, args: [] }), '*')
    if (!playing) frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'unMute', args: [] }), '*')
    setPlaying((current) => !current)
  }

  return (
    <section className="playlist-section section-wrap" id="playlist">
      <div className="section-heading reveal">
        <span className="section-eyebrow"><span /> PRESS PLAY, THINK OF US <span /></span>
        <h2>Our Little <em>Playlist</em> 🎵</h2>
        <p>One birthday song, with all my love tucked inside.</p>
      </div>
      <article className="music-card reveal">
        <div className="music-card-top"><span className="music-vinyl"><span><Heart size={20} fill="currentColor" /></span></span><div className="music-meta"><span className="music-label">A SONG FOR YOUR DAY</span><h3>{birthdayContent.songTitle}</h3><p>{birthdayContent.songArtist}</p></div><span className="music-note"><Music2 size={20} /></span></div>
        <div className="youtube-frame">
          <iframe
            ref={player}
            src={`https://www.youtube.com/embed/${encodeURIComponent(birthdayContent.youtubeVideoId)}?autoplay=1&mute=1&enablejsapi=1&playsinline=1&rel=0`}
            title={`${birthdayContent.songTitle} by ${birthdayContent.songArtist}`}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="music-controls">
          <div className="music-autoplay-note"><Headphones size={15} /><span>Autoplay may be muted by your browser</span></div>
          <button className={`music-play-button${playing ? ' is-playing' : ''}`} onClick={togglePlayback}><span className="music-play-icon">{playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}</span>{playing ? 'Pause song' : 'Play Our Song ❤️'}{!playing && <Volume2 size={15} />}</button>
        </div>
        <p className="music-footnote"><Music2 size={12} /> One player, one song, just for us <a className="music-watch-link" href={`https://www.youtube.com/watch?v=${encodeURIComponent(birthdayContent.youtubeVideoId)}`} target="_blank" rel="noreferrer">Open on YouTube <ExternalLink size={11} /></a></p>
      </article>
    </section>
  )
}
