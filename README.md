# Perplexity TypeScript API Library

[![NPM version](<https://img.shields.io/npm/v/@perplexity-ai/perplexity_ai.svg?label=npm%20(stable)>)](https://npmjs.org/package/@perplexity-ai/perplexity_ai) ![npm bundle size](https://img.shields.io/bundlephobia/minzip/@perplexity-ai/perplexity_ai)

This library provides convenient access to the Perplexity REST API from server-side TypeScript or JavaScript.

The REST API documentation can be found on [docs.perplexity.ai](https://docs.perplexity.ai/). The full API of this library can be found in [api.md](api.md).

## Installation

```sh
npm install @perplexity-ai/perplexity_ai
```

## Usage

The full API of this library can be found in [api.md](api.md).
Runnable TypeScript examples for each API are available in [examples](examples).

### Search API

Get ranked web search results with real-time information:

```js
import Perplexity from '@perplexity-ai/perplexity_ai';

const client = new Perplexity({
  apiKey: process.env['PERPLEXITY_API_KEY'], // This is the default and can be omitted
});

const search = await client.search.create({
  query: 'latest AI developments 2024',
  max_results: 5,
});

for (const result of search.results) {
  console.log(`${result.title}: ${result.url}`);
}
```

### Chat Completions

Get AI responses with real-time web search grounding:

```js
import Perplexity from '@perplexity-ai/perplexity_ai';

const client = new Perplexity({
  apiKey: process.env['PERPLEXITY_API_KEY'], // This is the default and can be omitted
});

const streamChunk = await client.chat.completions.create({
  messages: [{ role: 'user', content: 'Tell me about the latest developments in AI' }],
  model: 'sonar',
});

console.log(streamChunk.choices[0].message.content);
```

### Embeddings

Use the pplx-embed-v2 models. Start with `pplx-embed-v2-context-0.6b` for higher
throughput and lower latency, and choose `pplx-embed-v2-context-9b` for retrieval
quality. Their 1024-dimension outputs share one embedding space, so you can index
with one model and query with the other. The `pplx-embed-v1-*` and
`pplx-embed-context-v1-*` models still work but will be phased out during 2027.
See the [Embeddings guide](https://docs.perplexity.ai/docs/embeddings/contextualized-embeddings)
for parameters and limits.

v2 models require `input_type`: `'query'` for the text a user types to search, and
`'document'` for everything you index, including short titles or summaries. The
shape of `input` sets the shape of the response:

| `input`                                      | `input_type` | Response                                                    |
| -------------------------------------------- | ------------ | ----------------------------------------------------------- |
| String or array of strings                   | `'query'`    | One embedding per query, `data[i].embedding`                |
| String or array of strings                   | `'document'` | One embedding per document, `data[i].embedding`             |
| Array of chunk arrays, one per document      | `'document'` | One embedding per chunk, `data[i].data[j].embedding`        |
| Array of image objects                       | `'document'` | One embedding per image, `data[i].embedding`                |
| Array of image objects with `num_chunks` > 1 | `'document'` | One embedding per image region, `data[i].data[j].embedding` |

```js
import Perplexity from '@perplexity-ai/perplexity_ai';

const client = new Perplexity();

const query = await client.embeddings.create({
  input: ['What drives scientific breakthroughs?'],
  input_type: 'query',
  model: 'pplx-embed-v2-context-0.6b',
});
console.log(query.data?.[0]?.embedding);

// Each chunk is embedded in the context of its whole document. Send
// non-overlapping chunks in source order.
const documents = await client.embeddings.create({
  input: [
    ['Curiosity sparks questions.', 'They drive breakthroughs.'],
    ['The Curiosity rover explores Mars.'],
  ],
  input_type: 'document',
  model: 'pplx-embed-v2-context-0.6b',
});
for (const document of documents.data ?? []) {
  for (const chunk of document.data ?? []) {
    console.log(document.index, chunk.index, chunk.embedding);
  }
}
```

Images are base64 data URIs such as
`{ type: 'image', image: 'data:image/png;base64,...' }`. A request holds either
text or images, not both. Embeddings are base64-encoded signed int8 values by
default; decode one with `new Int8Array(Buffer.from(embedding, 'base64'))` and
compare with cosine similarity.

### Advanced Search Features

#### Multi-Query Search

Run multiple related searches in a single request:

```js
const search = await client.search.create({
  query: ['renewable energy trends 2024', 'solar power innovations', 'wind energy developments'],
  max_results: 10,
});
```

#### Domain Filtering

Limit search results to specific trusted domains:

```js
const search = await client.search.create({
  query: 'climate change research',
  search_domain_filter: ['science.org', 'pnas.org', 'cell.com', 'nature.com'],
  max_results: 10,
});
```

#### Date Filtering

Filter results by recency or specific date ranges:

```js
// Get results from the past week
const recentSearch = await client.search.create({
  query: 'latest AI developments',
  search_recency_filter: 'week',
});

// Search within a specific date range
const dateRangeSearch = await client.search.create({
  query: 'AI developments',
  search_after_date_filter: '01/01/2024',
  search_before_date_filter: '12/31/2024',
});
```

#### Academic Search

Search academic sources for research purposes:

```js
const academicSearch = await client.search.create({
  query: 'machine learning algorithms',
  search_mode: 'academic',
  max_results: 10,
});
```

## Streaming responses

We provide support for streaming responses using Server Sent Events (SSE).

```ts
import Perplexity from '@perplexity-ai/perplexity_ai';

const client = new Perplexity();

const stream = await client.chat.completions.create({
  messages: [{ role: 'user', content: 'Tell me about the latest developments in AI' }],
  model: 'sonar',
  stream: true,
});
for await (const streamChunk of stream) {
  console.log(streamChunk.id);
}
```

If you need to cancel a stream, you can `break` from the loop
or call `stream.controller.abort()`.

### Request & Response types

This library includes TypeScript definitions for all request params and response fields. You may import and use them like so:

```ts
import Perplexity from '@perplexity-ai/perplexity_ai';

const client = new Perplexity({
  apiKey: process.env['PERPLEXITY_API_KEY'], // This is the default and can be omitted
});

// Search API types
const searchParams: Perplexity.Search.SearchCreateParams = {
  query: 'artificial intelligence trends',
  max_results: 5,
  search_mode: 'web',
};
const searchResponse: Perplexity.Search.SearchCreateResponse = await client.search.create(searchParams);

// Responses API types
const responseParams: Perplexity.ResponseCreateParams = {
  input: 'What is the capital of France?',
  model: 'openai/gpt-5.5',
};
const response: Perplexity.ResponseCreateResponse = await client.responses.create(responseParams);

// Chat Completions types
const chatParams: Perplexity.Chat.CompletionCreateParams = {
  messages: [{ role: 'user', content: 'What is the capital of France?' }],
  model: 'sonar',
};
const streamChunk: Perplexity.StreamChunk = await client.chat.completions.create(chatParams);
```

Documentation for each method, request param, and response field are available in docstrings and will appear on hover in most modern editors.

## Handling errors

When the library is unable to connect to the API,
or if the API returns a non-success status code (i.e., 4xx or 5xx response),
a subclass of `APIError` will be thrown:

```ts
// Search API error handling
const search = await client.search.create({ query: 'AI developments', max_results: 5 }).catch(async (err) => {
  if (err instanceof Perplexity.APIError) {
    console.log(err.status); // 400
    console.log(err.name); // BadRequestError
    console.log(err.headers); // {server: 'nginx', ...}
  } else {
    throw err;
  }
});

// Chat completions error handling
const streamChunk = await client.chat.completions
  .create({
    messages: [{ role: 'user', content: 'What is the capital of France?' }],
    model: 'sonar',
  })
  .catch(async (err) => {
    if (err instanceof Perplexity.APIError) {
      console.log(err.status); // 400
      console.log(err.name); // BadRequestError
      console.log(err.headers); // {server: 'nginx', ...}
    } else {
      throw err;
    }
  });
```

Error codes are as follows:

| Status Code | Error Type                 |
| ----------- | -------------------------- |
| 400         | `BadRequestError`          |
| 401         | `AuthenticationError`      |
| 403         | `PermissionDeniedError`    |
| 404         | `NotFoundError`            |
| 422         | `UnprocessableEntityError` |
| 429         | `RateLimitError`           |
| >=500       | `InternalServerError`      |
| N/A         | `APIConnectionError`       |

### Retries

Certain errors will be automatically retried 2 times by default, with a short exponential backoff.
Connection errors (for example, due to a network connectivity problem), 408 Request Timeout, 409 Conflict,
429 Rate Limit, and >=500 Internal errors will all be retried by default.

You can use the `maxRetries` option to configure or disable this:

```js
// Configure the default for all requests:
const client = new Perplexity({
  maxRetries: 0, // default is 2
});

// Or, configure per-request:
await client.search.create(
  { query: 'AI developments', max_results: 5 },
  {
    maxRetries: 5,
  },
);

await client.chat.completions.create(
  { messages: [{ role: 'user', content: 'What is the capital of France?' }], model: 'sonar' },
  {
    maxRetries: 5,
  },
);
```

### Timeouts

Requests time out after 15 minutes by default. You can configure this with a `timeout` option:

```ts
// Configure the default for all requests:
const client = new Perplexity({
  timeout: 20 * 1000, // 20 seconds (default is 15 minutes)
});

// Override per-request:
await client.search.create(
  { query: 'AI developments', max_results: 5 },
  {
    timeout: 5 * 1000,
  },
);

await client.chat.completions.create(
  { messages: [{ role: 'user', content: 'What is the capital of France?' }], model: 'sonar' },
  {
    timeout: 5 * 1000,
  },
);
```

On timeout, an `APIConnectionTimeoutError` is thrown.

Note that requests which time out will be [retried twice by default](#retries).

## Advanced Usage

### Accessing raw Response data (e.g., headers)

The "raw" `Response` returned by `fetch()` can be accessed through the `.asResponse()` method on the `APIPromise` type that all methods return.
This method returns as soon as the headers for a successful response are received and does not consume the response body, so you are free to write custom parsing or streaming logic.

You can also use the `.withResponse()` method to get the raw `Response` along with the parsed data.
Unlike `.asResponse()` this method consumes the body, returning once it is parsed.

```ts
const client = new Perplexity();

// With search API
const searchResponse = await client.search.create({ query: 'AI developments', max_results: 5 }).asResponse();
console.log(searchResponse.headers.get('X-My-Header'));
console.log(searchResponse.statusText); // access the underlying Response object

const { data: search, response: rawSearchResponse } = await client.search
  .create({ query: 'AI developments', max_results: 5 })
  .withResponse();
console.log(rawSearchResponse.headers.get('X-My-Header'));
console.log(search.results.length);

// With chat completions
const chatResponse = await client.chat.completions
  .create({ messages: [{ role: 'user', content: 'What is the capital of France?' }], model: 'sonar' })
  .asResponse();
console.log(chatResponse.headers.get('X-My-Header'));
console.log(chatResponse.statusText); // access the underlying Response object

const { data: streamChunk, response: rawChatResponse } = await client.chat.completions
  .create({ messages: [{ role: 'user', content: 'What is the capital of France?' }], model: 'sonar' })
  .withResponse();
console.log(rawChatResponse.headers.get('X-My-Header'));
console.log(streamChunk.id);
```

### Logging

> [!IMPORTANT]
> All log messages are intended for debugging only. The format and content of log messages
> may change between releases.

#### Log levels

The log level can be configured in two ways:

1. Via the `PERPLEXITY_LOG` environment variable
2. Using the `logLevel` client option (overrides the environment variable if set)

```ts
import Perplexity from '@perplexity-ai/perplexity_ai';

const client = new Perplexity({
  logLevel: 'debug', // Show all log messages
});
```

Available log levels, from most to least verbose:

- `'debug'` - Show debug messages, info, warnings, and errors
- `'info'` - Show info messages, warnings, and errors
- `'warn'` - Show warnings and errors (default)
- `'error'` - Show only errors
- `'off'` - Disable all logging

At the `'debug'` level, all HTTP requests and responses are logged, including headers and bodies.
Some authentication-related headers are redacted, but sensitive data in request and response bodies
may still be visible.

#### Custom logger

By default, this library logs to `globalThis.console`. You can also provide a custom logger.
Most logging libraries are supported, including [pino](https://www.npmjs.com/package/pino), [winston](https://www.npmjs.com/package/winston), [bunyan](https://www.npmjs.com/package/bunyan), [consola](https://www.npmjs.com/package/consola), [signale](https://www.npmjs.com/package/signale), and [@std/log](https://jsr.io/@std/log). If your logger doesn't work, please open an issue.

When providing a custom logger, the `logLevel` option still controls which messages are emitted, messages
below the configured level will not be sent to your logger.

```ts
import Perplexity from '@perplexity-ai/perplexity_ai';
import pino from 'pino';

const logger = pino();

const client = new Perplexity({
  logger: logger.child({ name: 'Perplexity' }),
  logLevel: 'debug', // Send all messages to pino, allowing it to filter
});
```

### Making custom/undocumented requests

This library is typed for convenient access to the documented API. If you need to access undocumented
endpoints, params, or response properties, the library can still be used.

#### Undocumented endpoints

To make requests to undocumented endpoints, you can use `client.get`, `client.post`, and other HTTP verbs.
Options on the client, such as retries, will be respected when making these requests.

```ts
await client.post('/some/path', {
  body: { some_prop: 'foo' },
  query: { some_query_arg: 'bar' },
});
```

#### Undocumented request params

To make requests using undocumented parameters, you may use `// @ts-expect-error` on the undocumented
parameter. This library doesn't validate at runtime that the request matches the type, so any extra values you
send will be sent as-is.

```ts
client.search.create({
  // ...
  // @ts-expect-error baz is not yet public
  baz: 'undocumented option',
});

client.chat.completions.create({
  // ...
  // @ts-expect-error baz is not yet public
  baz: 'undocumented option',
});
```

For requests with the `GET` verb, any extra params will be in the query, all other requests will send the
extra param in the body.

If you want to explicitly send an extra argument, you can do so with the `query`, `body`, and `headers` request
options.

#### Undocumented response properties

To access undocumented response properties, you may access the response object with `// @ts-expect-error` on
the response object, or cast the response object to the requisite type. Like the request params, we do not
validate or strip extra properties from the response from the API.

### Customizing the fetch client

By default, this library expects a global `fetch` function is defined.

If you want to use a different `fetch` function, you can either polyfill the global:

```ts
import fetch from 'my-fetch';

globalThis.fetch = fetch;
```

Or pass it to the client:

```ts
import Perplexity from '@perplexity-ai/perplexity_ai';
import fetch from 'my-fetch';

const client = new Perplexity({ fetch });
```

### Fetch options

If you want to set custom `fetch` options without overriding the `fetch` function, you can provide a `fetchOptions` object when instantiating the client or making a request. (Request-specific options override client options.)

```ts
import Perplexity from '@perplexity-ai/perplexity_ai';

const client = new Perplexity({
  fetchOptions: {
    // `RequestInit` options
  },
});
```

#### Configuring proxies

To modify proxy behavior, you can provide custom `fetchOptions` that add runtime-specific proxy
options to requests:

**Node** <sup>[[docs](https://github.com/nodejs/undici/blob/main/docs/docs/api/ProxyAgent.md#example---proxyagent-with-fetch)]</sup>

```ts
import Perplexity from '@perplexity-ai/perplexity_ai';
import * as undici from 'undici';

const proxyAgent = new undici.ProxyAgent('http://localhost:8888');
const client = new Perplexity({
  fetchOptions: {
    dispatcher: proxyAgent,
  },
});
```

**Bun** <sup>[[docs](https://bun.sh/guides/http/proxy)]</sup>

```ts
import Perplexity from '@perplexity-ai/perplexity_ai';

const client = new Perplexity({
  fetchOptions: {
    proxy: 'http://localhost:8888',
  },
});
```

**Deno** <sup>[[docs](https://docs.deno.com/api/deno/~/Deno.createHttpClient)]</sup>

```ts
import Perplexity from 'npm:@perplexity-ai/perplexity_ai';

const httpClient = Deno.createHttpClient({ proxy: { url: 'http://localhost:8888' } });
const client = new Perplexity({
  fetchOptions: {
    client: httpClient,
  },
});
```

## Frequently Asked Questions

## Semantic versioning

This package generally follows [SemVer](https://semver.org/spec/v2.0.0.html) conventions, though certain backwards-incompatible changes may be released as minor versions:

1. Changes that only affect static types, without breaking runtime behavior.
2. Changes to library internals which are technically public but not intended or documented for external use. _(Please open a GitHub issue to let us know if you are relying on such internals.)_
3. Changes that we do not expect to impact the vast majority of users in practice.

We take backwards-compatibility seriously and work hard to ensure you can rely on a smooth upgrade experience.

We are keen for your feedback; please open an [issue](https://www.github.com/perplexityai/perplexity-node/issues) with questions, bugs, or suggestions.

## Requirements

TypeScript >= 5.0 is supported.

### Migrating from 0.37

Version 0.38 drops CommonJS and TypeScript 4 support. Use ESM and TypeScript 5 or newer.

Two nested response aliases now match their generated container types:

- `InputItem.InputMessage.ContentPartArray` is the full content array, not one content part.
- `ResponsesUsage.ToolCallsDetails` is the full per-tool record, not one tool's details.

The following runtimes are supported:

- Web browsers (Up-to-date Chrome, Firefox, Safari, Edge, and more)
- Node.js 20 LTS or later ([non-EOL](https://endoflife.date/nodejs)) versions.
- Deno v1.28.0 or higher.
- Bun 1.0 or later.
- Cloudflare Workers.
- Vercel Edge Runtime.
- Jest 28 or greater with the `"node"` environment (`"jsdom"` is not supported at this time).
- Nitro v2.6 or greater.

Note that React Native is not supported at this time.

If you are interested in other runtime environments, please open or upvote an issue on GitHub.

## Contributing

See [the contributing documentation](./CONTRIBUTING.md).
