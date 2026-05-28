import { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import QRCodeStyling from 'qr-code-styling';
import './QRGenerator.css';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
  { code: 'el', label: 'Ελληνικά' },
  { code: 'hu', label: 'Magyar' },
  { code: 'pl', label: 'Polski' },
];

const COLORS = [
  { key: 'black',   value: '#000000' },
  { key: 'grey',    value: '#808080' },
  { key: 'magenta', value: '#e9007a' },
  { key: 'blue',    value: '#00a8e3' },
];

const DOT_STYLES   = ['squares', 'dots', 'rounded'];
const CORNER_STYLES = ['square', 'dots', 'rounded'];

function cornerSquareType(style) {
  if (style === 'dots')   return 'dot';
  if (style === 'rounded') return 'extra-rounded';
  return 'square';
}

function cornerDotType(style) {
  return style === 'square' ? 'square' : 'dot';
}

function dotTypeFor(style) {
  if (style === 'squares') return 'square';
  return style;
}

function sanitizeFilename(url) {
  return url.replace(/^https?:\/\//, '').replace(/[^a-zA-Z0-9._-]/g, '_');
}

export default function QRGenerator() {
  const { t, i18n } = useTranslation();
  const [url, setUrl]             = useState('');
  const [dotStyle, setDotStyle]   = useState('squares');
  const [cornerStyle, setCorner]  = useState('square');
  const [color, setColor]         = useState('black');

  const qrRef  = useRef(null);
  const qrCode = useRef(null);

  const colorValue = COLORS.find(c => c.key === color)?.value ?? '#000000';

  useEffect(() => {
    qrCode.current = new QRCodeStyling({
      width: 280,
      height: 280,
      type: 'canvas',
      data: 'https://www.telekom.de',
      image: '/api/logo',
      qrOptions: { errorCorrectionLevel: 'H' },
      dotsOptions:          { color: '#000000', type: 'square' },
      cornersSquareOptions: { color: '#000000', type: 'square' },
      cornersDotOptions:    { color: '#000000', type: 'square' },
      imageOptions:         { crossOrigin: 'anonymous', margin: 8, imageSize: 0.35 },
      backgroundOptions:    { color: '#ffffff' },
    });
    qrCode.current.append(qrRef.current);

    return () => {
      if (qrRef.current) qrRef.current.innerHTML = '';
    };
  }, []);

  useEffect(() => {
    if (!qrCode.current) return;
    qrCode.current.update({
      data:                 url || 'https://www.telekom.de',
      dotsOptions:          { color: colorValue, type: dotTypeFor(dotStyle) },
      cornersSquareOptions: { color: colorValue, type: cornerSquareType(cornerStyle) },
      cornersDotOptions:    { color: colorValue, type: cornerDotType(cornerStyle) },
    });
  }, [url, dotStyle, cornerStyle, colorValue]);

  const handleDownload = () => {
    if (!url) return;
    qrCode.current?.download({ name: `t-${sanitizeFilename(url)}`, extension: 'png' });
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title-block">
          <h1 className="card-title">{t('title')}</h1>
          <p className="card-description">{t('description')}</p>
        </div>
        <div className="header-controls">
          <div className="lang-selector">
            <label htmlFor="lang-select" className="lang-label">{t('language')}</label>
            <select
              id="lang-select"
              value={i18n.language}
              onChange={e => i18n.changeLanguage(e.target.value)}
              className="lang-select"
            >
              {LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.label}</option>
              ))}
            </select>
          </div>
          <img src="/api/logo" alt="Deutsche Telekom" className="header-logo" />
        </div>
      </div>

      <div className="card-body">
        <div className="form-section">

          <div className="form-group">
            <label className="form-label">{t('urlLabel')}</label>
            <input
              type="url"
              className="url-input"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder={t('urlPlaceholder')}
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t('styleLabel')}</label>
            <div className="btn-group">
              {DOT_STYLES.map(s => (
                <button
                  key={s}
                  className={`toggle-btn${dotStyle === s ? ' active' : ''}`}
                  onClick={() => setDotStyle(s)}
                >
                  {t(`style${s.charAt(0).toUpperCase()}${s.slice(1)}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{t('cornerLabel')}</label>
            <div className="btn-group">
              {CORNER_STYLES.map(s => (
                <button
                  key={s}
                  className={`toggle-btn${cornerStyle === s ? ' active' : ''}`}
                  onClick={() => setCorner(s)}
                >
                  {t(`corner${s.charAt(0).toUpperCase()}${s.slice(1)}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">{t('colorLabel')}</label>
            <div className="color-group">
              {COLORS.map(c => (
                <button
                  key={c.key}
                  className={`color-btn${color === c.key ? ' active' : ''}`}
                  style={{ '--swatch': c.value }}
                  onClick={() => setColor(c.key)}
                  title={t(`color${c.key.charAt(0).toUpperCase()}${c.key.slice(1)}`)}
                  aria-label={t(`color${c.key.charAt(0).toUpperCase()}${c.key.slice(1)}`)}
                />
              ))}
            </div>
          </div>

        </div>

        <div className="preview-section">
          <div ref={qrRef} className="qr-canvas-wrap" />
        </div>
      </div>

      <div className="card-footer">
        <button className="download-btn" onClick={handleDownload} disabled={!url}>
          {t('download')}
        </button>
      </div>
    </div>
  );
}
