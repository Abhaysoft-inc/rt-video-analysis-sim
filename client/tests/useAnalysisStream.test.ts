import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useAnalysisStream } from '../src/hooks/useAnalysisStream';

describe('useAnalysisStream', () => {
    let mockEventSource: any;

    beforeEach(() => {
        mockEventSource = {
            onmessage: null,
            onerror: null,
            onopen: null,
            close: vi.fn(),
        };
        // @ts-ignore
        global.EventSource = vi.fn(function () { return mockEventSource; });
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.clearAllMocks();
    });

    const mockSteps = [
        { id: 1, stage: 'queued', name: 'Queued' },
        { id: 2, stage: 'downloading_video', name: 'Downloading Video' },
        { id: 3, stage: 'completed', name: 'Completed' }
    ];

    it('should initialize with connecting status and default values', () => {
        const { result } = renderHook(() => useAnalysisStream('123', mockSteps));

        expect(result.current.connectionStatus).toBe('connecting');
        expect(result.current.currentStep).toBe(1);
        expect(result.current.progress).toBe(0);
        expect(result.current.message).toBe('Waiting for stream...');
        expect(result.current.logs).toEqual([]);
    });

    it('should handle successful connection', () => {
        const { result } = renderHook(() => useAnalysisStream('123', mockSteps));

        act(() => {
            if (mockEventSource.onopen) mockEventSource.onopen(new Event('open'));
        });

        expect(result.current.connectionStatus).toBe('connected');
    });

    it('should process incoming SSE messages and update state', () => {
        const { result } = renderHook(() => useAnalysisStream('123', mockSteps));

        act(() => {
            if (mockEventSource.onmessage) {
                mockEventSource.onmessage({
                    data: JSON.stringify({
                        stage: 'downloading_video',
                        progress: 45,
                        message: 'Downloading assets'
                    })
                });
            }
        });

        expect(result.current.currentStep).toBe(2);
        expect(result.current.progress).toBe(45);
        expect(result.current.message).toBe('Downloading assets');
        expect(result.current.logs.length).toBe(1);
        expect(result.current.logs[0].text).toBe('Downloading assets');
    });

    it('should close connection when stage is completed', () => {
        const { result } = renderHook(() => useAnalysisStream('123', mockSteps));

        act(() => {
            if (mockEventSource.onmessage) {
                mockEventSource.onmessage({
                    data: JSON.stringify({
                        stage: 'completed',
                        progress: 100,
                        message: 'Done'
                    })
                });
            }
        });

        expect(mockEventSource.close).toHaveBeenCalled();
        expect(result.current.connectionStatus).toBe('connected');
    });

    it('should attempt visual reconnection on error', () => {
        const { result } = renderHook(() => useAnalysisStream('123', mockSteps));

        act(() => {
            if (mockEventSource.onerror) mockEventSource.onerror(new Event('error'));
        });

        expect(result.current.connectionStatus).toBe('reconnecting');
        expect(mockEventSource.close).toHaveBeenCalled();
    });
});
