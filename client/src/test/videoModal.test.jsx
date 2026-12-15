import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import VideoModal from '../components/common/VideoModal';

const baseVideo = {
  title: 'Test Video',
  category: 'Demo',
  duration: '2:00',
};

describe('VideoModal security', () => {
  it('renders iframe with youtube-nocookie embed for valid youtube.com URL', () => {
    const { container } = render(
      <VideoModal
        video={{ ...baseVideo, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }}
        onClose={() => {}}
      />
    );
    const iframe = container.querySelector('iframe');
    expect(iframe).not.toBeNull();
    expect(iframe.getAttribute('src')).toContain('youtube-nocookie.com/embed/');
    expect(iframe.getAttribute('src')).toContain('dQw4w9WgXcQ');
  });

  it('renders iframe for valid youtu.be URL', () => {
    const { container } = render(
      <VideoModal
        video={{ ...baseVideo, videoUrl: 'https://youtu.be/dQw4w9WgXcQ' }}
        onClose={() => {}}
      />
    );
    const iframe = container.querySelector('iframe');
    expect(iframe).not.toBeNull();
    expect(iframe.getAttribute('src')).toContain('youtube-nocookie.com/embed/');
  });

  it('shows fallback and no iframe for lookalike YouTube domain', () => {
    const { container } = render(
      <VideoModal
        video={{ ...baseVideo, videoUrl: 'https://notyoutube.com/watch?v=abc' }}
        onClose={() => {}}
      />
    );
    expect(container.querySelector('iframe')).toBeNull();
    expect(screen.getByText('Video not available.')).toBeTruthy();
    expect(document.body.innerHTML).not.toContain('notyoutube.com');
  });

  it('shows fallback and no iframe for invalid video ID', () => {
    const { container } = render(
      <VideoModal
        video={{ ...baseVideo, videoUrl: 'https://www.youtube.com/watch?v=short' }}
        onClose={() => {}}
      />
    );
    expect(container.querySelector('iframe')).toBeNull();
    expect(screen.getByText('Video not available.')).toBeTruthy();
  });

  it('shows fallback and no iframe for missing video ID', () => {
    const { container } = render(
      <VideoModal
        video={{ ...baseVideo, videoUrl: 'https://www.youtube.com/watch' }}
        onClose={() => {}}
      />
    );
    expect(container.querySelector('iframe')).toBeNull();
    expect(screen.getByText('Video not available.')).toBeTruthy();
  });

  it('rejects arbitrary external MP4 URL', () => {
    const { container } = render(
      <VideoModal
        video={{
          ...baseVideo,
          videoUrl: 'https://evil.example.com/payload.mp4',
        }}
        onClose={() => {}}
      />
    );
    expect(container.querySelector('video')).toBeNull();
    expect(screen.getByText('Video not available.')).toBeTruthy();
    expect(document.body.innerHTML).not.toContain('evil.example.com');
  });

  it('rejects HTTP MP4 URL', () => {
    const { container } = render(
      <VideoModal
        video={{ ...baseVideo, videoUrl: 'http://localhost/video.mp4' }}
        onClose={() => {}}
      />
    );
    expect(container.querySelector('video')).toBeNull();
    expect(screen.getByText('Video not available.')).toBeTruthy();
  });

  it('renders video element for allowed origin MP4', () => {
    const { container } = render(
      <VideoModal
        video={{
          ...baseVideo,
          videoUrl: `https://${window.location.hostname}/assets/video/sample.mp4`,
        }}
        onClose={() => {}}
      />
    );
    const videoEl = container.querySelector('video');
    expect(videoEl).not.toBeNull();
  });

  it('does not expose unsafe URL in the DOM', () => {
    const unsafeUrl = 'javascript:alert(1)';
    const { container } = render(
      <VideoModal video={{ ...baseVideo, videoUrl: unsafeUrl }} onClose={() => {}} />
    );
    expect(container.querySelector('iframe')).toBeNull();
    expect(container.querySelector('video')).toBeNull();
    expect(container.innerHTML).not.toContain(unsafeUrl);
  });

  it('renders fallback when no videoUrl is provided', () => {
    const { container } = render(<VideoModal video={{ ...baseVideo }} onClose={() => {}} />);
    expect(screen.getByText('Video not available.')).toBeTruthy();
    expect(container.querySelector('iframe')).toBeNull();
    expect(container.querySelector('video')).toBeNull();
  });
});
