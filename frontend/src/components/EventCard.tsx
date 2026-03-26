interface EventCardProps {
  title: string;
  date: string;
  time: string;
  location: string;
  type: 'regular' | 'extended';
  description?: string;
}

function EventCard({ title, date, time, location, type }: EventCardProps) {
  const dateObj = new Date(date);
  const day = dateObj.getDate();
  const month = dateObj.toLocaleDateString('de-DE', { month: 'short' }).toUpperCase();

  return (
    <div className="event-card">
      <div className="event-card__date">
        <span className="event-card__date-day">{day}</span>
        <span className="event-card__date-month">{month}</span>
      </div>
      <div className="event-card__content">
        <span className={`event-card__type event-card__type--${type}`}>
          {type === 'extended' ? '✦ Extended Session' : 'Regular Session'}
        </span>
        <h3 className="event-card__title">{title}</h3>
        <div className="event-card__meta">
          <span>{time} Uhr</span>
          <span>{location}</span>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
