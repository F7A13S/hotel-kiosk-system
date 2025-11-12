import { ReactNode } from 'react';

type NoticeProps = {
  tone?: 'info' | 'warning' | 'error';
  children: ReactNode;
};

export default function Notice({ tone = 'info', children }: NoticeProps) {
  const colors = {
    info:   { bg: '#0e2230', border: '#1f4560' },
    warning:{ bg: '#30270e', border: '#60501f' },
    error:  { bg: '#301417', border: '#602930' }
  }[tone];

  return (
    <div style={{
      padding: '12px 14px',
      borderRadius: 12,
      background: colors.bg,
      border: `1px solid ${colors.border}`,
      marginTop: 12
    }}>
      {children}
    </div>
  );
}
