import '@gravity-ui/uikit/styles/fonts.css';
import '@gravity-ui/uikit/styles/styles.css';
import ReactDOM from 'react-dom/client';

import { App } from './app/App';

// eslint-disable-next-line unicorn/prefer-query-selector
const container = document.getElementById('root')!;
const root = ReactDOM.createRoot(container);

root.render(<App />);
