import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import VideoForm from '../src/components/VideoForm';
import { useVideoForm } from '../src/hooks/useVideoForm';

// Mock the hook
vi.mock('../src/hooks/useVideoForm');

describe('VideoForm', () => {
    const mockUseVideoForm = {
        url: '',
        setUrl: vi.fn(),
        file: null,
        setFile: vi.fn(),
        isLoading: false,
        handleFileSelect: vi.fn(),
        handleSubmit: vi.fn((e) => e?.preventDefault()),
    };

    beforeEach(() => {
        vi.clearAllMocks();
        // @ts-ignore
        useVideoForm.mockReturnValue(mockUseVideoForm);
    });

    it('renders the form correctly', () => {
        render(<VideoForm />);
        expect(screen.getByPlaceholderText('Paste Video URL')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /analyze/i })).toBeInTheDocument();
    });

    it('updates url when typing in the input', () => {
        render(<VideoForm />);
        const input = screen.getByPlaceholderText('Paste Video URL');

        fireEvent.change(input, { target: { value: 'http://test.com/video.mp4' } });

        expect(mockUseVideoForm.setUrl).toHaveBeenCalledWith('http://test.com/video.mp4');
        expect(mockUseVideoForm.setFile).toHaveBeenCalledWith(null);
    });

    it('shows loading state when isLoading is true', () => {
        // @ts-ignore
        useVideoForm.mockReturnValue({ ...mockUseVideoForm, isLoading: true });

        render(<VideoForm />);
        expect(screen.getByRole('button')).toBeDisabled();
        // Check for the spinner svg or loading text if you have it
        expect(screen.getByRole('button')).toContainHTML('svg');
    });

    it('calls handleSubmit when the form is submitted', () => {
        render(<VideoForm />);
        // Pass a mocked value for url so the button is not disabled
        // @ts-ignore
        useVideoForm.mockReturnValue({ ...mockUseVideoForm, url: 'http://test.com/video.mp4' });

        // Re-render to pick up the new mocked return value
        render(<VideoForm />);

        const form = screen.getAllByRole('button', { name: /analyze/i })[1].closest('form');

        fireEvent.submit(form!);

        expect(mockUseVideoForm.handleSubmit).toHaveBeenCalled();
    });
});
