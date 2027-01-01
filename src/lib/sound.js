// The plug click is synthesised, so there is no audio file to download.
let audio

// Browsers only allow sound after a tap or a press, so call this from one.
export function unlockSound() {
  const Context = window.AudioContext || window.webkitAudioContext
  if (!Context) return
  audio ||= new Context()
  if (audio.state === 'suspended') audio.resume()
}

// A short filtered burst of noise.
function tick(at, frequency, volume) {
  const length = Math.floor(audio.sampleRate * 0.025)
  const buffer = audio.createBuffer(1, length, audio.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3
  const source = new AudioBufferSourceNode(audio, { buffer })
  const filter = new BiquadFilterNode(audio, { type: 'bandpass', frequency, Q: 2.5 })
  const gain = new GainNode(audio, { gain: volume })
  source.connect(filter).connect(gain).connect(audio.destination)
  source.start(at)
}

export function plugClick() {
  navigator.vibrate?.(18)
  if (!audio) return
  tick(audio.currentTime, 2600, 0.5)
  tick(audio.currentTime + 0.045, 1600, 0.9)
}
