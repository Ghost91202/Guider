// Suppress punycode deprecation early (catch warnings before other modules load)
process.on('warning', (warning) => {
	if (warning && warning.name === 'DeprecationWarning' && typeof warning.message === 'string' && warning.message.includes('punycode')) {
		return;
	}
	console.warn(warning.name, warning && warning.message);
});

// Lightweight index that delegates to src/server.js
require('./src/server');
