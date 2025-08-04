import { useEffect, useRef, useState } from 'react';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';

type RecorderState = 'idle' | 'recording';

const audioRecorderPlayer = new AudioRecorderPlayer();

export const useRecorder = () => {
  const [recorderState, setRecorderState] = useState<RecorderState>('idle');
  const [recordings, setRecordings] = useState<string[]>([]);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const canStopRef = useRef(false);

  useEffect(() => {
    return () => {
      audioRecorderPlayer.stopPlayer();
    };
  }, []);

  const startRecording = async () => {
    if (recorderState !== 'idle' || recordings.length >= 3) return;
    try {
      await audioRecorderPlayer.stopPlayer();
      await audioRecorderPlayer.startRecorder();
      setRecorderState('recording');
      canStopRef.current = false;

      setTimeout(() => {
        canStopRef.current = true;
      }, 500);
    } catch (error) {
      console.log('Start error:', error);
      setRecorderState('idle');
    }
  };

  const stopRecording = async () => {
    if (recorderState !== 'recording' || !canStopRef.current) return;
    try {
      const result = await audioRecorderPlayer.stopRecorder();
      setRecorderState('idle');
      if (result?.startsWith('file://')) {
        setRecordings((prev) => [...prev, result]);
      }
    } catch (error) {
      console.log('Stop error:', error);
      setRecorderState('idle');
    }
  };

  const handlePlay = (filePath: string, index: number) => {
    if (playingIndex === index) {
      audioRecorderPlayer.stopPlayer();
      setPlayingIndex(null);
    } else {
      setPlayingIndex(index);
      audioRecorderPlayer.startPlayer(filePath);
    }
  };

  const handleDelete = (index: number) => {
    setRecordings((prev) => prev.filter((_, i) => i !== index));
  };

  return {
    recorderState,
    recordings,
    playingIndex,
    startRecording,
    stopRecording,
    handlePlay,
    handleDelete,
  };
};
