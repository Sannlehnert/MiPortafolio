const paths = {
  diagonal: 'M4 12 12 4M5 4h7v7',
  down: 'M8 3v10m-4-4 4 4 4-4',
  up: 'M8 13V3m-4 4 4-4 4 4',
  left: 'M13 8H3m4-4L3 8l4 4',
  plus: 'M3 8h10M8 3v10',
  minus: 'M3 8h10',
  close: 'm4 4 8 8m0-8-8 8',
};

export function Icon({ name }) {
  return (
    <svg className="ui-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}
