document.addEventListener('DOMContentLoaded', () => {
    let count = 0;let mala = 0;
    const currentCountEl = document.getElementById('currentCount');
    const malaCountEl = document.getElementById('malaCount');
    const countBtn = document.getElementById('countBtn');
    const resetBtn = document.getElementById('resetBtn');
    const playBtn = document.getElementById('playBtn');
if (!countBtn || !resetBtn || !playBtn || !currentCountEl || !malaCountEl) {
 console.error('One or more elements not found. Check your IDs in HTML.');  return;}
 countBtn.addEventListener('click', () => { count++;
 if (count >= 109) {
            count = 0; mala++; malaCountEl.textContent = mala;
        }  currentCountEl.textContent = count; });
 resetBtn.addEventListener('click', () => {
     count = 0; mala = 0; currentCountEl.textContent = count;
        malaCountEl.textContent = mala;}); let availableVoices = [];
 function loadVoices() {
        if ('speechSynthesis' in window) {availableVoices = speechSynthesis.getVoices();  } }
if ('speechSynthesis' in window) {loadVoices();
        speechSynthesis.onvoiceschanged = loadVoices; }
  function playHareKrishna() {
        if (!('speechSynthesis' in window)) return;  const mantraText =
            'হরে কৃষ্ণ হরে কৃষ্ণ, কৃষ্ণ কৃষ্ণ হরে হরে; হরে রাম হরে রাম, রাম রাম হরে হরে';
   const utterance = new SpeechSynthesisUtterance(mantraText);
 utterance.rate = 0.9;  utterance.pitch = 1.0; utterance.volume = 1;
 const voices = speechSynthesis.getVoices(); let selectedVoice = null;
selectedVoice = voices.find(
            voice =>  (voice.lang.startsWith('bn') || voice.lang.startsWith('hi')) &&
                voice.name.toLowerCase().includes('female')  );
 if (!selectedVoice) { selectedVoice = voices.find(
                voice => voice.lang.startsWith('bn') || voice.lang.startsWith('hi') );  }
   if (!selectedVoice) {  selectedVoice = voices.find(voice =>
                voice.name.toLowerCase().includes('female')  ); }
 if (selectedVoice) { utterance.voice = selectedVoice; }
 utterance.lang = 'bn-BD'; speechSynthesis.cancel(); speechSynthesis.speak(utterance); }
playBtn.addEventListener('click', playHareKrishna);});
