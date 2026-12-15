import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import EventCalendar from '../components/events/EventCalendar';

const baseEvents = [
  {
    slug: 'event-past',
    eventName: 'Past Event',
    startDate: '2026-11-01',
    endDate: '2026-11-02',
    status: 'past',
  },
  {
    slug: 'event-upcoming-1',
    eventName: 'Upcoming Event 1',
    startDate: '2027-01-10',
    endDate: '2027-01-10',
    status: 'upcoming',
  },
  {
    slug: 'event-upcoming-2',
    eventName: 'Upcoming Event 2',
    startDate: '2027-02-06',
    endDate: '2027-02-06',
    status: 'upcoming',
  },
];

function wrap(ui) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('EventCalendar', () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date('2026-12-15T10:00:00Z') });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts cursorDate at today month', () => {
    wrap(<EventCalendar events={baseEvents} />);
    expect(screen.getByText('December 2026')).toBeInTheDocument();
  });

  it('starts hoveredDate at the next upcoming event start date', () => {
    wrap(<EventCalendar events={baseEvents} />);
    expect(screen.getByText('2027-01-10')).toBeInTheDocument();
  });

  it('sets hoveredDate to null when there are no upcoming events', () => {
    wrap(
      <EventCalendar
        events={[{ slug: 'e1', eventName: 'Past', startDate: '2026-01-01', status: 'past' }]}
      />
    );
    expect(screen.queryByText('2026-01-01')).toBeNull();
  });
});
