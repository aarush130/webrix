const TestEnvironment = require('jest-environment-jsdom');
const {TextEncoder, TextDecoder} = require('util');

module.exports = class CustomTestEnvironment extends TestEnvironment {
    async setup() {
        await super.setup();
        // Polyfill TextEncoder/TextDecoder for jsdom environment
        this.global.TextEncoder = TextEncoder;
        this.global.TextDecoder = TextDecoder;
        // These are available in Node.js 18+ globals
        if (typeof Response !== 'undefined') {
            this.global.Response = Response;
        }
        if (typeof Request !== 'undefined') {
            this.global.Request = Request;
        }
        if (typeof ReadableStream !== 'undefined') {
            this.global.ReadableStream = ReadableStream;
        }
    }
};
