/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Loader2, Download, AudioLines } from 'lucide-react';

export default function App() {
  const [text, setText] = useState('');
  const [voice, setVoice] = useState('en-US-ChristopherNeural');
  const [rate, setRate] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setAudioUrl(null);

    const formData = new FormData();
    formData.append('text', text);
    formData.append('voice', voice);
    formData.append('rate', rate.toString());
    formData.append('pitch', pitch.toString());

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        let errStr = 'Failed to generate audio';
        try {
          const errData = await response.json();
          errStr = errData.error || errStr;
        } catch (_) {}
        throw new Error(errStr);
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-purple-500 selection:text-white py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gray-800 rounded-2xl shadow-inner border border-gray-700">
              <AudioLines className="w-10 h-10 text-purple-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4 tracking-tight">
            Neural TTS Engine
          </h1>
          <p className="text-gray-400 text-lg">Generate ultra-realistic voiceovers for your videos</p>
        </header>

        <main className="bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="text" className="block text-sm font-medium text-gray-300 mb-2">
                Script
              </label>
              <textarea
                id="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={6}
                required
                className="w-full bg-gray-900 border border-gray-600 rounded-xl p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none resize-y"
                placeholder="Enter your YouTube script here..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="voice" className="block text-sm font-medium text-gray-300 mb-2">
                  Voice
                </label>
                <select
                  id="voice"
                  value={voice}
                  onChange={(e) => setVoice(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-xl p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none appearance-none cursor-pointer"
                >
                  <optgroup label="English (US)">
                    <option value="en-US-AriaNeural">Aria (Female)</option>
                    <option value="en-US-GuyNeural">Guy (Male)</option>
                    <option value="en-US-ChristopherNeural">Christopher (Male)</option>
                    <option value="en-US-EricNeural">Eric (Male)</option>
                    <option value="en-US-MichelleNeural">Michelle (Female)</option>
                  </optgroup>
                  <optgroup label="English (UK)">
                    <option value="en-GB-SoniaNeural">Sonia (Female)</option>
                    <option value="en-GB-RyanNeural">Ryan (Male)</option>
                  </optgroup>
                  <optgroup label="Hindi (India)">
                    <option value="hi-IN-SwaraNeural">Swara (Female)</option>
                    <option value="hi-IN-MadhurNeural">Madhur (Male)</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label htmlFor="rate" className="block text-sm font-medium text-gray-300 mb-2 flex justify-between">
                  Speed <span>{rate > 0 ? `+${rate}` : rate}%</span>
                </label>
                <input
                  type="range"
                  id="rate"
                  min="-50"
                  max="50"
                  value={rate}
                  onChange={(e) => setRate(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-3"
                />
              </div>

              <div>
                <label htmlFor="pitch" className="block text-sm font-medium text-gray-300 mb-2 flex justify-between">
                  Pitch <span>{pitch > 0 ? `+${pitch}` : pitch}Hz</span>
                </label>
                <input
                  type="range"
                  id="pitch"
                  min="-50"
                  max="50"
                  value={pitch}
                  onChange={(e) => setPitch(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500 mt-3"
                />
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-900/30 border border-red-800 rounded-xl text-red-200 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg flex justify-center items-center group disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                  Generating Audio...
                </>
              ) : (
                'Generate Audio'
              )}
            </button>
          </form>

          {audioUrl && (
            <div className="mt-8 pt-8 border-t border-gray-700 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-xl font-bold text-gray-200 mb-4">Result</h3>
              <div className="flex flex-col md:flex-row items-center gap-4 bg-gray-900/50 p-4 rounded-xl border border-gray-700/50">
                <audio controls src={audioUrl} className="w-full md:flex-1 rounded-full [&::-webkit-media-controls-panel]:bg-gray-800 [&::-webkit-media-controls-current-time-display]:text-gray-200 [&::-webkit-media-controls-time-remaining-display]:text-gray-200" />
                <a
                  href={audioUrl}
                  download="voiceover.mp3"
                  className="w-full md:w-auto bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-xl transition duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Download className="w-5 h-5" />
                  Download MP3
                </a>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
