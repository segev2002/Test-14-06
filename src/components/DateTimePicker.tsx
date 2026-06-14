import './DateTimePicker.css';

interface DateTimePickerProps {
  name: string;
  value: string; // format: "YYYY-MM-DDTHH:mm"
  onChange: (name: string, value: string) => void;
  minDate?: string;
  error?: string;
}

export default function DateTimePicker({ name, value, onChange, minDate, error }: DateTimePickerProps) {
  const datePart = value ? value.slice(0, 10) : '';
  const timePart = value ? value.slice(11, 16) : '';

  const handleDate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    onChange(name, newDate ? `${newDate}T${timePart || '00:00'}` : '');
  };

  const handleTime = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = e.target.value;
    onChange(name, datePart ? `${datePart}T${newTime}` : '');
  };

  const minDateOnly = minDate ? minDate.slice(0, 10) : undefined;

  return (
    <div className={`dtp-wrap ${error ? 'dtp-error' : ''}`}>
      <div className="dtp-field">
        <div className="dtp-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </div>
        <input
          type="date"
          value={datePart}
          min={minDateOnly}
          onChange={handleDate}
          className="dtp-input"
        />
      </div>
      <div className="dtp-divider" />
      <div className="dtp-field">
        <div className="dtp-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <input
          type="time"
          value={timePart}
          onChange={handleTime}
          className="dtp-input"
        />
      </div>
    </div>
  );
}
