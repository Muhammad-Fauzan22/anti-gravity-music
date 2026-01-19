'use client';

import { useEffect, useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface VoiceControlProps {
    onCommand: (command: string) => void;
}

export function VoiceControl({ onCommand }: VoiceControlProps) {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [recognition, setRecognition] = useState<any>(null);

    useEffect(() => {
        if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
            // @ts-ignore
            const recognition = new window.webkitSpeechRecognition();
            recognition.continuous = true;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onresult = (event: any) => {
                const last = event.results.length - 1;
                const command = event.results[last][0].transcript.trim().toLowerCase();
                setTranscript(command);

                console.log("Voice Command:", command);

                if (command.includes('play') || command.includes('start')) {
                    onCommand('play');
                } else if (command.includes('pause') || command.includes('stop')) {
                    onCommand('pause');
                } else if (command.includes('record')) {
                    onCommand('record');
                }
            };

            recognition.onerror = (event: any) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };

            recognition.onend = () => {
                // Auto restart if supposed to be listening
                if (isListening) {
                    // recognition.start(); 
                    // Don't auto-restart aggressively to avoid loops
                    setIsListening(false);
                }
            };

            setRecognition(recognition);
        }
    }, []);

    const toggleListening = () => {
        if (recognition) {
            if (isListening) {
                recognition.stop();
                setIsListening(false);
            } else {
                recognition.start();
                setIsListening(true);
                setTranscript('Listening...');
            }
        } else {
            alert("Voice control not supported in this browser (Chrome recommended).");
        }
    };

    if (!recognition) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
            {isListening && (
                <div className="bg-black/80 text-white px-3 py-1 rounded-full text-xs border border-white/10 backdrop-blur-md animate-pulse">
                    {transcript}
                </div>
            )}
            <Button
                size="icon"
                onClick={toggleListening}
                className={`rounded-full shadow-2xl transition-all duration-500 ${isListening ? 'bg-red-500 hover:bg-red-600 scale-110' : 'bg-white/10 hover:bg-white/20'}`}
                title="Voice Command (Beta)"
            >
                {isListening ? <Mic className="size-4 animate-bounce" /> : <MicOff className="size-4 text-muted-foreground" />}
            </Button>
        </div>
    );
}
