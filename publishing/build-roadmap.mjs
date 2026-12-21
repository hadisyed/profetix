
import { buildPublication } from './build-publication.mjs';

buildPublication('roadmap').catch(error => {
    console.error('Publishing failed:', error.message);
    process.exitCode = 1;
});
