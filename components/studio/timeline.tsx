'use client';

import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { TimelineTrack } from './timeline-track';
import { motion } from 'framer-motion';

export interface TrackData {
    id: string;
    title: string;
    color: string;
    waveform?: number[];
    audioUrl?: string;
    pan?: number;
}

interface TimelineProps {
    tracks: TrackData[];
    setTracks: (tracks: TrackData[]) => void;
}

export function Timeline({ tracks, setTracks }: TimelineProps) {
    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            setTracks([...tracks].map(t => t)); // Just clone for now, logic below is cleaner

            const oldIndex = tracks.findIndex((item) => item.id === active.id);
            const newIndex = tracks.findIndex((item) => item.id === over.id);

            const newItems = [...tracks];
            const [movedItem] = newItems.splice(oldIndex, 1);
            newItems.splice(newIndex, 0, movedItem);

            setTracks(newItems);
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full flex flex-col"
        >
            {/* Timeline Header */}
            <div className="flex items-center justify-between mb-4 px-2">
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Gravity-less Timeline
                </h2>
                <div className="flex items-center gap-4">
                    <div className="text-sm text-gray-400">
                        {tracks.length} tracks
                    </div>
                    <button onClick={() => { }} className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg hover:opacity-90 transition-opacity text-sm font-semibold text-white">
                        + Add Track
                    </button>
                </div>
            </div>

            {/* Timeline Body dengan DnD */}
            <div className="flex-1 overflow-auto p-2 space-y-3 pb-24">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext items={tracks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                        {tracks.map((track) => (
                            <TimelineTrack key={track.id} {...track} />
                        ))}
                    </SortableContext>
                </DndContext>

                {/* Add Track Button */}
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full p-6 border-2 border-dashed border-white/10 rounded-xl hover:border-blue-400/50 hover:bg-blue-500/5 transition-all flex flex-col items-center justify-center gap-2"
                >
                    <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
                        <span className="text-2xl text-white">+</span>
                    </div>
                    <span className="text-gray-400">Drop audio file or click to add track</span>
                </motion.button>
            </div>
        </motion.div>
    );
}
