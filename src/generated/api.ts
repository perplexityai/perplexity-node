import { addOutputText, legacyQuery, legacyRequestOptions, ownBoolean, ownCursor, ownParameter, normalizeHeaders, multipartBody, pathSegment } from "./runtime.js";
import type { APIPromise, RequestOptions, SdkTransport, Stream } from "./runtime.js";
export type { APIPromise, HeaderValue, HeadersLike, RequestOptions, SdkTransport, Stream } from "./runtime.js";
export type AllowedToolCallersInput = ("direct" | "programmatic")[];
export type AllowedToolCallersOutput = ("direct" | "programmatic")[];
export type AnnotationInput = {
    end_index?: number;
    start_index?: number;
    title?: string;
    type?: string;
    url?: string;
};
export type AnnotationOutput = {
    end_index?: number;
    start_index?: number;
    title?: string;
    type?: string;
    url?: string;
};
export type ApiChatCompletionsRequestInput = {
    _debug_pro_search?: boolean;
    _force_new_agent?: boolean | null;
    _inputs?: number[] | null;
    _prompt_token_length?: number | null;
    best_of?: number | null;
    country?: string | null;
    cum_logprobs?: boolean | null;
    disable_search?: boolean | null;
    diverse_first_token?: boolean | null;
    enable_search_classifier?: boolean | null;
    file_workspace_id?: string | null;
    frequency_penalty?: number | null;
    has_image_url?: boolean;
    image_domain_filter?: string[] | null;
    image_format_filter?: string[] | null;
    language_preference?: string | null;
    last_updated_after_filter?: string | null;
    last_updated_before_filter?: string | null;
    latitude?: number | null;
    logprobs?: boolean | null;
    longitude?: number | null;
    max_tokens?: number | null;
    messages: ChatMessageInputInput[];
    model: string;
    n?: number | null;
    num_images?: number;
    num_search_results?: number;
    parallel_tool_calls?: boolean | null;
    presence_penalty?: number | null;
    ranking_model?: string | null;
    reasoning_effort?: ("minimal" | "low" | "medium" | "high") | null;
    response_format?: ResponseFormatTextInput | ResponseFormatJSONSchemaInput | ResponseFormatRegexInput | null;
    response_formatting_locale?: string | null;
    response_metadata?: ({} & Record<string, unknown>) | null;
    return_images?: boolean | null;
    return_related_questions?: boolean | null;
    safe_search?: boolean | null;
    search_after_date_filter?: string | null;
    search_before_date_filter?: string | null;
    search_domain_filter?: string[] | null;
    search_internal_properties?: ({} & Record<string, unknown>) | null;
    search_language_filter?: string[] | null;
    search_mode?: ("web" | "academic" | "sec") | null;
    search_recency_filter?: ("hour" | "day" | "week" | "month" | "year") | null;
    search_tenant?: string | null;
    stop?: string | string[] | null;
    stream?: boolean | null;
    stream_mode?: "full" | "concise";
    temperature?: number | null;
    thread_id?: string | null;
    tool_choice?: ("none" | "auto" | "required") | null;
    tools?: ToolSpecInput[] | null;
    top_k?: number | null;
    top_logprobs?: number | null;
    top_p?: number | null;
    updated_after_timestamp?: number | null;
    updated_before_timestamp?: number | null;
    use_threads?: boolean | null;
    user_original_query?: string | null;
    web_search_options?: WebSearchOptionsInput;
};
export type ApiChatCompletionsRequestOutput = {
    _debug_pro_search?: boolean;
    _force_new_agent?: boolean | null;
    _inputs?: number[] | null;
    _prompt_token_length?: number | null;
    best_of?: number | null;
    country?: string | null;
    cum_logprobs?: boolean | null;
    disable_search?: boolean | null;
    diverse_first_token?: boolean | null;
    enable_search_classifier?: boolean | null;
    file_workspace_id?: string | null;
    frequency_penalty?: number | null;
    has_image_url?: boolean;
    image_domain_filter?: string[] | null;
    image_format_filter?: string[] | null;
    language_preference?: string | null;
    last_updated_after_filter?: string | null;
    last_updated_before_filter?: string | null;
    latitude?: number | null;
    logprobs?: boolean | null;
    longitude?: number | null;
    max_tokens?: number | null;
    messages: ChatMessageInputOutput[];
    model: string;
    n?: number | null;
    num_images?: number;
    num_search_results?: number;
    parallel_tool_calls?: boolean | null;
    presence_penalty?: number | null;
    ranking_model?: string | null;
    reasoning_effort?: ("minimal" | "low" | "medium" | "high") | null;
    response_format?: ResponseFormatTextOutput | ResponseFormatJSONSchemaOutput | ResponseFormatRegexOutput | null;
    response_formatting_locale?: string | null;
    response_metadata?: ({} & Record<string, unknown>) | null;
    return_images?: boolean | null;
    return_related_questions?: boolean | null;
    safe_search?: boolean | null;
    search_after_date_filter?: string | null;
    search_before_date_filter?: string | null;
    search_domain_filter?: string[] | null;
    search_internal_properties?: ({} & Record<string, unknown>) | null;
    search_language_filter?: string[] | null;
    search_mode?: ("web" | "academic" | "sec") | null;
    search_recency_filter?: ("hour" | "day" | "week" | "month" | "year") | null;
    search_tenant?: string | null;
    stop?: string | string[] | null;
    stream?: boolean | null;
    stream_mode?: "full" | "concise";
    temperature?: number | null;
    thread_id?: string | null;
    tool_choice?: ("none" | "auto" | "required") | null;
    tools?: ToolSpecOutput[] | null;
    top_k?: number | null;
    top_logprobs?: number | null;
    top_p?: number | null;
    updated_after_timestamp?: number | null;
    updated_before_timestamp?: number | null;
    use_threads?: boolean | null;
    user_original_query?: string | null;
    web_search_options?: WebSearchOptionsOutput;
};
export type ApiPublicSearchResultInput = {
    date?: string | null;
    last_updated?: string | null;
    snippet?: string;
    source?: "web" | "attachment";
    title: string;
    url: string;
};
export type ApiPublicSearchResultOutput = {
    date?: string | null;
    last_updated?: string | null;
    snippet?: string;
    source?: "web" | "attachment";
    title: string;
    url: string;
};
export type ApiSearchPageInput = {
    date?: string | null;
    last_updated?: string | null;
    snippet: string;
    title: string;
    url: string;
};
export type ApiSearchPageOutput = {
    date?: string | null;
    last_updated?: string | null;
    snippet: string;
    title: string;
    url: string;
};
export type ApiSearchRequestInput = {
    country?: string | null;
    display_server_time?: boolean;
    last_updated_after_filter?: string | null;
    last_updated_before_filter?: string | null;
    latitude?: number;
    longitude?: number;
    max_results?: number;
    max_tokens?: number;
    max_tokens_per_page?: number;
    query: string | string[];
    search_after_date_filter?: string | null;
    search_before_date_filter?: string | null;
    search_context_size?: "low" | "medium" | "high" | "full";
    search_domain_filter?: string[] | null;
    search_language_filter?: string[] | null;
    search_mode?: ("web" | "academic" | "sec") | null;
    search_recency_filter?: ("hour" | "day" | "week" | "month" | "year") | null;
    search_type?: ("web" | "fast" | "people") | null;
    snapshot_as_of?: Date;
};
export type ApiSearchRequestOutput = {
    country?: string | null;
    display_server_time?: boolean;
    last_updated_after_filter?: string | null;
    last_updated_before_filter?: string | null;
    latitude?: number;
    longitude?: number;
    max_results?: number;
    max_tokens?: number;
    max_tokens_per_page?: number;
    query: string | string[];
    search_after_date_filter?: string | null;
    search_before_date_filter?: string | null;
    search_context_size?: "low" | "medium" | "high" | "full";
    search_domain_filter?: string[] | null;
    search_language_filter?: string[] | null;
    search_mode?: ("web" | "academic" | "sec") | null;
    search_recency_filter?: ("hour" | "day" | "week" | "month" | "year") | null;
    search_type?: ("web" | "fast" | "people") | null;
    snapshot_as_of?: string;
};
export type ApiSearchResponseInput = {
    id: string;
    results: ApiSearchPageInput[];
    server_time?: string | null;
};
export type ApiSearchResponseOutput = {
    id: string;
    results: ApiSearchPageOutput[];
    server_time?: string | null;
};
export type ApprovalFilterInput = {
    read_only?: boolean | null;
    tool_names?: string[] | null;
};
export type ApprovalFilterOutput = {
    read_only?: boolean | null;
    tool_names?: string[] | null;
};
export type ApprovalFiltersInput = {
    always?: (ApprovalFilterInput) | null;
    never?: (ApprovalFilterInput) | null;
};
export type ApprovalFiltersOutput = {
    always?: (ApprovalFilterOutput) | null;
    never?: (ApprovalFilterOutput) | null;
};
export type AsyncApiChatCompletionsRequestInput = {
    idempotency_key?: string | null;
    request: ApiChatCompletionsRequestInput;
};
export type AsyncApiChatCompletionsRequestOutput = {
    idempotency_key?: string | null;
    request: ApiChatCompletionsRequestOutput;
};
export type AsyncApiChatCompletionsResponseInput = {
    completed_at?: number | null;
    created_at: number;
    error_message?: string | null;
    failed_at?: number | null;
    id: string;
    model: string;
    response?: CompletionResponseInput | null;
    started_at?: number | null;
    status: AsyncProcessingStatusInput;
};
export type AsyncApiChatCompletionsResponseOutput = {
    completed_at?: number | null;
    created_at: number;
    error_message?: string | null;
    failed_at?: number | null;
    id: string;
    model: string;
    response?: CompletionResponseOutput | null;
    started_at?: number | null;
    status: AsyncProcessingStatusOutput;
};
export type AsyncApiChatCompletionsResponseSummaryInput = {
    completed_at?: number | null;
    created_at: number;
    failed_at?: number | null;
    id: string;
    model: string;
    started_at?: number | null;
    status: AsyncProcessingStatusInput;
};
export type AsyncApiChatCompletionsResponseSummaryOutput = {
    completed_at?: number | null;
    created_at: number;
    failed_at?: number | null;
    id: string;
    model: string;
    started_at?: number | null;
    status: AsyncProcessingStatusOutput;
};
export type AsyncProcessingStatusInput = "CREATED" | "IN_PROGRESS" | "COMPLETED" | "FAILED";
export type AsyncProcessingStatusOutput = "CREATED" | "IN_PROGRESS" | "COMPLETED" | "FAILED";
export type BatchInput = {
    cancelled_at?: number | null;
    cancelling_at?: number | null;
    completed_at?: number | null;
    completion_window: string;
    created_at: number;
    endpoint: string;
    error_file_id?: string | null;
    errors?: BatchErrorsInput | null;
    expired_at?: number | null;
    expires_at?: number | null;
    failed_at?: number | null;
    finalizing_at?: number | null;
    id: string;
    in_progress_at?: number | null;
    input_file_id: string;
    metadata?: ({} & Record<string, string>) | null;
    object: "batch";
    output_file_id?: string | null;
    request_counts: BatchRequestCountsInput;
    status: "validating" | "in_progress" | "finalizing" | "completed" | "expired" | "cancelling" | "cancelled" | "failed";
    usage: BatchUsageInput;
};
export type BatchOutput = {
    cancelled_at?: number | null;
    cancelling_at?: number | null;
    completed_at?: number | null;
    completion_window: string;
    created_at: number;
    endpoint: string;
    error_file_id?: string | null;
    errors?: BatchErrorsOutput | null;
    expired_at?: number | null;
    expires_at?: number | null;
    failed_at?: number | null;
    finalizing_at?: number | null;
    id: string;
    in_progress_at?: number | null;
    input_file_id: string;
    metadata?: ({} & Record<string, string>) | null;
    object: "batch";
    output_file_id?: string | null;
    request_counts: BatchRequestCountsOutput;
    status: "validating" | "in_progress" | "finalizing" | "completed" | "expired" | "cancelling" | "cancelled" | "failed";
    usage: BatchUsageOutput;
};
export type BatchCreateRequestInput = {
    completion_window?: "24h";
    endpoint: "/v1/responses";
    input_file_id: string;
    metadata?: ({} & Record<string, string>) | null;
};
export type BatchCreateRequestOutput = {
    completion_window?: "24h";
    endpoint: "/v1/responses";
    input_file_id: string;
    metadata?: ({} & Record<string, string>) | null;
};
export type BatchErrorInput = {
    code: string;
    line?: number | null;
    message: string;
};
export type BatchErrorOutput = {
    code: string;
    line?: number | null;
    message: string;
};
export type BatchErrorsInput = {
    data: BatchErrorInput[];
    object: "list";
};
export type BatchErrorsOutput = {
    data: BatchErrorOutput[];
    object: "list";
};
export type BatchListInput = {
    data: BatchInput[];
    first_id?: string | null;
    has_more: boolean;
    last_id?: string | null;
    object: "list";
};
export type BatchListOutput = {
    data: BatchOutput[];
    first_id?: string | null;
    has_more: boolean;
    last_id?: string | null;
    object: "list";
};
export type BatchRequestCountsInput = {
    completed: number;
    failed: number;
    total: number;
};
export type BatchRequestCountsOutput = {
    completed: number;
    failed: number;
    total: number;
};
export type BatchUsageInput = {
    input_tokens: number;
    input_tokens_details: {
        cached_tokens: number;
    };
    output_tokens: number;
    output_tokens_details: {
        reasoning_tokens: number;
    };
    total_tokens: number;
};
export type BatchUsageOutput = {
    input_tokens: number;
    input_tokens_details: {
        cached_tokens: number;
    };
    output_tokens: number;
    output_tokens_details: {
        reasoning_tokens: number;
    };
    total_tokens: number;
};
export type BrowserSessionResponseInput = {
    session_id?: string;
    status?: "running" | "stopped";
};
export type BrowserSessionResponseOutput = {
    session_id?: string;
    status?: "running" | "stopped";
};
export type BrowserToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    type: "browser";
};
export type BrowserToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    type: "browser";
};
export type BuiltinSkillInput = {
    name: "search" | "office" | "office/docx" | "office/pdf" | "office/pptx" | "office/xlsx";
    type: "builtin";
};
export type BuiltinSkillOutput = {
    name: "search" | "office" | "office/docx" | "office/pdf" | "office/pptx" | "office/xlsx";
    type: "builtin";
};
export type ChatMessageInputInput = {
    content: string | (ChatMessageContentTextChunkInput | ChatMessageContentImageChunkInput | ChatMessageContentFileChunkInput | ChatMessageContentPDFChunkInput | ChatMessageContentVideoChunkInput)[] | null;
    reasoning_steps?: ReasoningStepInputInput[] | null;
    role: ChatMessageRoleInput;
    tool_call_id?: string | null;
    tool_calls?: ToolCallInput[] | null;
};
export type ChatMessageInputOutput = {
    content: string | (ChatMessageContentTextChunkOutput | ChatMessageContentImageChunkOutput | ChatMessageContentFileChunkOutput | ChatMessageContentPDFChunkOutput | ChatMessageContentVideoChunkOutput)[] | null;
    reasoning_steps?: ReasoningStepInputOutput[] | null;
    role: ChatMessageRoleOutput;
    tool_call_id?: string | null;
    tool_calls?: ToolCallOutput[] | null;
};
export type ChatMessageOutputInput = {
    content: string | (ChatMessageContentTextChunkInput | ChatMessageContentImageChunkInput | ChatMessageContentFileChunkInput | ChatMessageContentPDFChunkInput | ChatMessageContentVideoChunkInput)[] | null;
    reasoning_steps?: ReasoningStepOutputInput[] | null;
    role: ChatMessageRoleInput;
    tool_call_id?: string | null;
    tool_calls?: ToolCallInput[] | null;
};
export type ChatMessageOutputOutput = {
    content: string | (ChatMessageContentTextChunkOutput | ChatMessageContentImageChunkOutput | ChatMessageContentFileChunkOutput | ChatMessageContentPDFChunkOutput | ChatMessageContentVideoChunkOutput)[] | null;
    reasoning_steps?: ReasoningStepOutputOutput[] | null;
    role: ChatMessageRoleOutput;
    tool_call_id?: string | null;
    tool_calls?: ToolCallOutput[] | null;
};
export type ChatMessageContentFileChunkInput = {
    file_name?: string | null;
    file_url: URLInput | string;
    type: "file_url";
};
export type ChatMessageContentFileChunkOutput = {
    file_name?: string | null;
    file_url: URLOutput | string;
    type: "file_url";
};
export type ChatMessageContentImageChunkInput = {
    image_url: URLInput | string;
    type: "image_url";
};
export type ChatMessageContentImageChunkOutput = {
    image_url: URLOutput | string;
    type: "image_url";
};
export type ChatMessageContentPDFChunkInput = {
    pdf_url: URLInput | string;
    type: "pdf_url";
};
export type ChatMessageContentPDFChunkOutput = {
    pdf_url: URLOutput | string;
    type: "pdf_url";
};
export type ChatMessageContentTextChunkInput = {
    text: string;
    type: "text";
};
export type ChatMessageContentTextChunkOutput = {
    text: string;
    type: "text";
};
export type ChatMessageContentVideoChunkInput = {
    type: "video_url";
    video_url: VideoURLInput | string;
};
export type ChatMessageContentVideoChunkOutput = {
    type: "video_url";
    video_url: VideoURLOutput | string;
};
export type ChatMessageRoleInput = "system" | "user" | "assistant" | "tool";
export type ChatMessageRoleOutput = "system" | "user" | "assistant" | "tool";
export type ChoiceInput = {
    delta: ChatMessageOutputInput;
    finish_reason?: ("stop" | "length") | null;
    index: number;
    message: ChatMessageOutputInput;
};
export type ChoiceOutput = {
    delta: ChatMessageOutputOutput;
    finish_reason?: ("stop" | "length") | null;
    index: number;
    message: ChatMessageOutputOutput;
};
export type CompletionResponseInput = {
    choices: ChoiceInput[];
    citations?: string[] | null;
    created: number;
    id: string;
    model: string;
    object?: string;
    search_results?: ApiPublicSearchResultInput[] | null;
    status?: CompletionResponseStatusInput | null;
    type?: CompletionResponseTypeInput | null;
    usage?: UsageInfoInput | null;
};
export type CompletionResponseOutput = {
    choices: ChoiceOutput[];
    citations?: string[] | null;
    created: number;
    id: string;
    model: string;
    object?: string;
    search_results?: ApiPublicSearchResultOutput[] | null;
    status?: CompletionResponseStatusOutput | null;
    type?: CompletionResponseTypeOutput | null;
    usage?: UsageInfoOutput | null;
};
export type CompletionResponseStatusInput = "PENDING" | "COMPLETED";
export type CompletionResponseStatusOutput = "PENDING" | "COMPLETED";
export type CompletionResponseTypeInput = "message" | "info" | "end_of_stream";
export type CompletionResponseTypeOutput = "message" | "info" | "end_of_stream";
export type ConnectorToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    allowed_tools?: string[];
    id: string;
    require_approval?: RequireApprovalInput;
    server_description?: string;
    server_label: string;
    type: "connector";
};
export type ConnectorToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    allowed_tools?: string[];
    id: string;
    require_approval?: RequireApprovalOutput;
    server_description?: string;
    server_label: string;
    type: "connector";
};
export type ContentPartInput = {
    annotations?: AnnotationInput[];
    text: string;
    type: ContentPartTypeInput;
};
export type ContentPartOutput = {
    annotations?: AnnotationOutput[];
    text: string;
    type: ContentPartTypeOutput;
};
export type ContentPartTypeInput = "output_text";
export type ContentPartTypeOutput = "output_text";
export type ContextCostInput = {
    currency: ContextCurrencyInput;
    total_cost: number;
};
export type ContextCostOutput = {
    currency: ContextCurrencyOutput;
    total_cost: number;
};
export type ContextCurrencyInput = "USD";
export type ContextCurrencyOutput = "USD";
export type ContextDocumentInput = {
    highlights?: string;
    html?: string;
    links?: string[];
    markdown?: string;
    metadata?: ContextMetadataInput;
    status: ContextStatusInput;
    url: string;
};
export type ContextDocumentOutput = {
    highlights?: string;
    html?: string;
    links?: string[];
    markdown?: string;
    metadata?: ContextMetadataOutput;
    status: ContextStatusOutput;
    url: string;
};
export type ContextHighlightsInput = {
    max_tokens_per_url?: number;
    query: string;
    subqueries?: string[];
};
export type ContextHighlightsOutput = {
    max_tokens_per_url?: number;
    query: string;
    subqueries?: string[];
};
export type ContextMarkdownOptionsInput = {
    inline_links?: boolean;
};
export type ContextMarkdownOptionsOutput = {
    inline_links?: boolean;
};
export type ContextMetadataInput = {
    author?: string;
    content_type?: string;
    description?: string;
    fetched_at?: Date;
    language?: string;
    last_modified?: string;
    origin?: "cached" | "live";
    published_date?: string;
    source_url: string;
    title?: string;
} & Record<string, (string | string[]) | string | string | string | Date | string | string | ("cached" | "live") | string | string | string>;
export type ContextMetadataOutput = {
    author?: string;
    content_type?: string;
    description?: string;
    fetched_at?: string;
    language?: string;
    last_modified?: string;
    origin?: "cached" | "live";
    published_date?: string;
    source_url: string;
    title?: string;
} & Record<string, (string | string[]) | string | string | string | string | string | string | ("cached" | "live") | string | string | string>;
export type ContextRequestInput = {
    cache_only?: boolean;
    formats?: ("markdown" | "html" | "links" | "highlights")[];
    highlights?: ContextHighlightsInput;
    if_modified_since?: string;
    markdown?: ContextMarkdownOptionsInput;
    max_age_seconds?: number;
    snapshot_as_of?: Date;
    timeout_ms?: number;
    urls: string[];
};
export type ContextRequestOutput = {
    cache_only?: boolean;
    formats?: ("markdown" | "html" | "links" | "highlights")[];
    highlights?: ContextHighlightsOutput;
    if_modified_since?: string;
    markdown?: ContextMarkdownOptionsOutput;
    max_age_seconds?: number;
    snapshot_as_of?: string;
    timeout_ms?: number;
    urls: string[];
};
export type ContextResponseInput = {
    request_id: string;
    results: ContextDocumentInput[];
    usage: ContextUsageInput;
};
export type ContextResponseOutput = {
    request_id: string;
    results: ContextDocumentOutput[];
    usage: ContextUsageOutput;
};
export type ContextStatusInput = {
    message?: string;
    status_code?: number;
    type: "ok" | "not_modified" | "invalid_url" | "blocked" | "bot_challenge" | "crawl_failed" | "crawl_timeout" | "no_text" | "no_content" | "transient_error" | "persistent_error" | "internal_error";
};
export type ContextStatusOutput = {
    message?: string;
    status_code?: number;
    type: "ok" | "not_modified" | "invalid_url" | "blocked" | "bot_challenge" | "crawl_failed" | "crawl_timeout" | "no_text" | "no_content" | "transient_error" | "persistent_error" | "internal_error";
};
export type ContextualizedEmbeddingObjectInput = {
    data?: EmbeddingObjectInput[];
    index?: number;
    object?: string;
};
export type ContextualizedEmbeddingObjectOutput = {
    data?: EmbeddingObjectOutput[];
    index?: number;
    object?: string;
};
export type ContextualizedEmbeddingsRequestInput = {
    dimensions?: number;
    encoding_format?: "base64_int8" | "base64_binary";
    input: string[][];
    model: "pplx-embed-context-v1-0.6b" | "pplx-embed-context-v1-4b";
};
export type ContextualizedEmbeddingsRequestOutput = {
    dimensions?: number;
    encoding_format?: "base64_int8" | "base64_binary";
    input: string[][];
    model: "pplx-embed-context-v1-0.6b" | "pplx-embed-context-v1-4b";
};
export type ContextualizedEmbeddingsResponseInput = {
    data?: ContextualizedEmbeddingObjectInput[];
    model?: string;
    object?: string;
    usage?: EmbeddingsUsageInput;
};
export type ContextualizedEmbeddingsResponseOutput = {
    data?: ContextualizedEmbeddingObjectOutput[];
    model?: string;
    object?: string;
    usage?: EmbeddingsUsageOutput;
};
export type ContextUsageInput = {
    cost: ContextCostInput;
    fetched_urls: number;
};
export type ContextUsageOutput = {
    cost: ContextCostOutput;
    fetched_urls: number;
};
export type CostInput = {
    citation_tokens_cost?: number | null;
    input_tokens_cost: number;
    output_tokens_cost: number;
    reasoning_tokens_cost?: number | null;
    request_cost?: number | null;
    search_queries_cost?: number | null;
    total_cost: number;
};
export type CostOutput = {
    citation_tokens_cost?: number | null;
    input_tokens_cost: number;
    output_tokens_cost: number;
    reasoning_tokens_cost?: number | null;
    request_cost?: number | null;
    search_queries_cost?: number | null;
    total_cost: number;
};
export type CreateBrowserSessionRequestInput = {};
export type CreateBrowserSessionRequestOutput = {};
export type CreateMonitorRequestInput = {
    allow_backfill?: boolean;
    goal?: string;
    metadata?: MonitorMetadataInput;
    name: string;
    schedule: MonitorScheduleRequestInput;
    targets: MonitorTargetsInput;
    webhook?: (Record<string, unknown> & (MonitorWebhookRequestInput)) | null;
};
export type CreateMonitorRequestOutput = {
    allow_backfill?: boolean;
    goal?: string;
    metadata?: MonitorMetadataOutput;
    name: string;
    schedule: MonitorScheduleRequestOutput;
    targets: MonitorTargetsOutput;
    webhook?: (Record<string, unknown> & (MonitorWebhookRequestOutput)) | null;
};
export type CurrencyInput = "USD";
export type CurrencyOutput = "USD";
export type CustomSkillInput = {
    id: string;
    type: "custom";
    version?: string;
};
export type CustomSkillOutput = {
    id: string;
    type: "custom";
    version?: string;
};
export type DateInput = string;
export type DateOutput = string;
export type DateFiltersInput = {
    last_updated_after_filter?: DateInput;
    last_updated_before_filter?: DateInput;
    search_after_date_filter?: DateInput;
    search_before_date_filter?: DateInput;
    search_recency_filter?: SearchRecencyFilterInput;
};
export type DateFiltersOutput = {
    last_updated_after_filter?: DateOutput;
    last_updated_before_filter?: DateOutput;
    search_after_date_filter?: DateOutput;
    search_before_date_filter?: DateOutput;
    search_recency_filter?: SearchRecencyFilterOutput;
};
export type DecisionAnswerInput = DecisionNoulAnswerInput | DecisionScoreAnswerInput | DecisionChoiceAnswerInput;
export type DecisionAnswerOutput = DecisionNoulAnswerOutput | DecisionScoreAnswerOutput | DecisionChoiceAnswerOutput;
export type DecisionChoiceAnswerInput = {
    choice: string;
    confidence: number;
    probabilities: {} & Record<string, number>;
    type: "choice";
};
export type DecisionChoiceAnswerOutput = {
    choice: string;
    confidence: number;
    probabilities: {} & Record<string, number>;
    type: "choice";
};
export type DecisionChoiceQuestionInput = {
    criteria: {} & Record<string, string | ({} & Record<string, unknown>) | unknown[] | null>;
    instructions?: string | ({} & Record<string, unknown>) | unknown[] | null;
    type: "choice";
};
export type DecisionChoiceQuestionOutput = {
    criteria: {} & Record<string, string | ({} & Record<string, unknown>) | unknown[] | null>;
    instructions?: string | ({} & Record<string, unknown>) | unknown[] | null;
    type: "choice";
};
export type DecisionFetchedResultInput = {
    snippet: string;
    title: string;
    url: string;
};
export type DecisionFetchedResultOutput = {
    snippet: string;
    title: string;
    url: string;
};
export type DecisionNoulAnswerInput = {
    noul: number;
    type: "noul";
};
export type DecisionNoulAnswerOutput = {
    noul: number;
    type: "noul";
};
export type DecisionNoulCriteriaInput = {
    false?: string | ({} & Record<string, unknown>) | unknown[] | null;
    true?: string | ({} & Record<string, unknown>) | unknown[] | null;
} | null;
export type DecisionNoulCriteriaOutput = {
    false?: string | ({} & Record<string, unknown>) | unknown[] | null;
    true?: string | ({} & Record<string, unknown>) | unknown[] | null;
} | null;
export type DecisionNoulQuestionInput = {
    criteria?: DecisionNoulCriteriaInput;
    instructions?: string | ({} & Record<string, unknown>) | unknown[] | null;
    type: "noul";
};
export type DecisionNoulQuestionOutput = {
    criteria?: DecisionNoulCriteriaOutput;
    instructions?: string | ({} & Record<string, unknown>) | unknown[] | null;
    type: "noul";
};
export type DecisionQuestionInput = DecisionNoulQuestionInput | DecisionChoiceQuestionInput | DecisionScoreQuestionInput;
export type DecisionQuestionOutput = DecisionNoulQuestionOutput | DecisionChoiceQuestionOutput | DecisionScoreQuestionOutput;
export type DecisionScoreAnswerInput = {
    confidence: number;
    legend: {} & Record<string, string | ({} & Record<string, unknown>) | unknown[]>;
    probabilities: {} & Record<string, number>;
    score: number;
    type: "score";
};
export type DecisionScoreAnswerOutput = {
    confidence: number;
    legend: {} & Record<string, string | ({} & Record<string, unknown>) | unknown[]>;
    probabilities: {} & Record<string, number>;
    score: number;
    type: "score";
};
export type DecisionScoreQuestionInput = {
    criteria: (string | ({} & Record<string, unknown>) | unknown[])[];
    instructions?: string | ({} & Record<string, unknown>) | unknown[] | null;
    type: "score";
};
export type DecisionScoreQuestionOutput = {
    criteria: (string | ({} & Record<string, unknown>) | unknown[])[];
    instructions?: string | ({} & Record<string, unknown>) | unknown[] | null;
    type: "score";
};
export type DecisionSearchResultInput = {
    date?: string;
    last_updated?: string;
    snippet: string;
    title: string;
    url: string;
};
export type DecisionSearchResultOutput = {
    date?: string;
    last_updated?: string;
    snippet: string;
    title: string;
    url: string;
};
export type DecisionsRequestInput = {
    max_staleness?: number;
    mode?: "web_grounding";
    model: string;
    questions: {} & Record<string, DecisionQuestionInput>;
    state: string | ({} & Record<string, unknown>) | unknown[];
};
export type DecisionsRequestOutput = {
    max_staleness?: number;
    mode?: "web_grounding";
    model: string;
    questions: {} & Record<string, DecisionQuestionOutput>;
    state: string | ({} & Record<string, unknown>) | unknown[];
};
export type DecisionsResponseInput = {
    answers: {} & Record<string, DecisionAnswerInput>;
    fetched_results?: DecisionFetchedResultInput[];
    model: string;
    search_results?: DecisionSearchResultInput[];
    usage: DecisionUsageInput;
};
export type DecisionsResponseOutput = {
    answers: {} & Record<string, DecisionAnswerOutput>;
    fetched_results?: DecisionFetchedResultOutput[];
    model: string;
    search_results?: DecisionSearchResultOutput[];
    usage: DecisionUsageOutput;
};
export type DecisionToolCallDetailsInput = {
    invocation: number;
};
export type DecisionToolCallDetailsOutput = {
    invocation: number;
};
export type DecisionUsageInput = {
    input_tokens: number;
    output_tokens: number;
    tool_calls_details?: {} & Record<string, DecisionToolCallDetailsInput>;
};
export type DecisionUsageOutput = {
    input_tokens: number;
    output_tokens: number;
    tool_calls_details?: {} & Record<string, DecisionToolCallDetailsOutput>;
};
export type DeleteMonitorResponseInput = {
    deleted: boolean;
    id: string;
    object: "monitor";
};
export type DeleteMonitorResponseOutput = {
    deleted: boolean;
    id: string;
    object: "monitor";
};
export type EmbeddingObjectInput = {
    data?: EmbeddingObjectInput[];
    embedding?: string;
    index?: number;
    object?: string;
};
export type EmbeddingObjectOutput = {
    data?: EmbeddingObjectOutput[];
    embedding?: string;
    index?: number;
    object?: string;
};
export type EmbeddingsRequestInput = {
    dimensions?: number;
    encoding_format?: "base64_int8" | "base64_binary";
    input: string | string[] | string[][] | {
        image: string;
        type: "image";
    }[];
    input_type?: "query" | "document";
    model: "pplx-embed-v1-0.6b" | "pplx-embed-v1-4b" | "pplx-embed-v2-context-9b" | "pplx-embed-v2-context-0.6b";
    num_chunks?: 1 | 2 | 4 | 8 | 16 | 32;
};
export type EmbeddingsRequestOutput = {
    dimensions?: number;
    encoding_format?: "base64_int8" | "base64_binary";
    input: string | string[] | string[][] | {
        image: string;
        type: "image";
    }[];
    input_type?: "query" | "document";
    model: "pplx-embed-v1-0.6b" | "pplx-embed-v1-4b" | "pplx-embed-v2-context-9b" | "pplx-embed-v2-context-0.6b";
    num_chunks?: 1 | 2 | 4 | 8 | 16 | 32;
};
export type EmbeddingsResponseInput = {
    data?: EmbeddingObjectInput[];
    model?: string;
    object?: string;
    usage?: EmbeddingsUsageInput;
};
export type EmbeddingsResponseOutput = {
    data?: EmbeddingObjectOutput[];
    model?: string;
    object?: string;
    usage?: EmbeddingsUsageOutput;
};
export type EmbeddingsUsageInput = {
    cost?: {
        currency?: "USD";
        input_cost?: number;
        total_cost?: number;
    };
    prompt_tokens?: number;
    total_tokens?: number;
};
export type EmbeddingsUsageOutput = {
    cost?: {
        currency?: "USD";
        input_cost?: number;
        total_cost?: number;
    };
    prompt_tokens?: number;
    total_tokens?: number;
};
export type ErrorInfoInput = {
    code?: string;
    message: string;
    type?: string;
};
export type ErrorInfoOutput = {
    code?: string;
    message: string;
    type?: string;
};
export type EventMonitorInput = {
    id: string;
    metadata: {} & Record<string, string>;
    name: string;
    pause_reason?: MonitorPauseReasonInput;
    status: MonitorStatusInput;
};
export type EventMonitorOutput = {
    id: string;
    metadata: {} & Record<string, string>;
    name: string;
    pause_reason?: MonitorPauseReasonOutput;
    status: MonitorStatusOutput;
};
export type EventTypeInput = "response.created" | "response.in_progress" | "response.completed" | "response.failed" | "response.output_item.added" | "response.output_item.done" | "response.output_text.delta" | "response.output_text.done" | "response.reasoning.started" | "response.reasoning.search_queries" | "response.reasoning.search_results" | "response.reasoning.image_search_queries" | "response.reasoning.image_search_results" | "response.reasoning.fetch_url_queries" | "response.reasoning.fetch_url_results" | "response.reasoning.stopped" | "response.skill.loaded" | "response.sandbox.created" | "response.sandbox.results";
export type EventTypeOutput = "response.created" | "response.in_progress" | "response.completed" | "response.failed" | "response.output_item.added" | "response.output_item.done" | "response.output_text.delta" | "response.output_text.done" | "response.reasoning.started" | "response.reasoning.search_queries" | "response.reasoning.search_results" | "response.reasoning.image_search_queries" | "response.reasoning.image_search_results" | "response.reasoning.fetch_url_queries" | "response.reasoning.fetch_url_results" | "response.reasoning.stopped" | "response.skill.loaded" | "response.sandbox.created" | "response.sandbox.results";
export type ExecutePythonStepDetailsInput = {
    code: string;
    result: string;
};
export type ExecutePythonStepDetailsOutput = {
    code: string;
    result: string;
};
export type FetchUrlContentStepDetailsInput = {
    contents: ApiPublicSearchResultInput[];
};
export type FetchUrlContentStepDetailsOutput = {
    contents: ApiPublicSearchResultOutput[];
};
export type FetchUrlQueriesEventInput = {
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.fetch_url_queries";
    urls: string[];
};
export type FetchUrlQueriesEventOutput = {
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.fetch_url_queries";
    urls: string[];
};
export type FetchUrlResultsEventInput = {
    contents: UrlContentInput[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.fetch_url_results";
};
export type FetchUrlResultsEventOutput = {
    contents: UrlContentOutput[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.fetch_url_results";
};
export type FetchUrlResultsOutputItemInput = {
    contents: UrlContentInput[];
    type: "fetch_url_results";
};
export type FetchUrlResultsOutputItemOutput = {
    contents: UrlContentOutput[];
    type: "fetch_url_results";
};
export type FetchUrlToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    filters?: {
        snapshot_as_of?: Date;
    };
    max_urls?: number;
    type: "fetch_url";
};
export type FetchUrlToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    filters?: {
        snapshot_as_of?: string;
    };
    max_urls?: number;
    type: "fetch_url";
};
export type FileDeletedInput = {
    deleted: boolean;
    id: string;
    object: "file";
};
export type FileDeletedOutput = {
    deleted: boolean;
    id: string;
    object: "file";
};
export type FileObjectInput = {
    bytes: number;
    created_at: number;
    expires_at?: number | null;
    filename: string;
    id: string;
    object: "file";
    purpose: FilePurposeInput;
};
export type FileObjectOutput = {
    bytes: number;
    created_at: number;
    expires_at?: number | null;
    filename: string;
    id: string;
    object: "file";
    purpose: FilePurposeOutput;
};
export type FileObjectListInput = {
    data: FileObjectInput[];
    first_id?: string | null;
    has_more: boolean;
    last_id?: string | null;
    object: "list";
};
export type FileObjectListOutput = {
    data: FileObjectOutput[];
    first_id?: string | null;
    has_more: boolean;
    last_id?: string | null;
    object: "list";
};
export type FilePurposeInput = "batch" | "batch_output";
export type FilePurposeOutput = "batch" | "batch_output";
export type FileUploadInput = {
    file: Blob;
    purpose: "batch";
};
export type FileUploadOutput = {
    file: string;
    purpose: "batch";
};
export type FinanceResultInput = {
    category: string;
    content: string;
    sources?: string[];
    tickers?: string[] | null;
};
export type FinanceResultOutput = {
    category: string;
    content: string;
    sources?: string[];
    tickers?: string[] | null;
};
export type FinanceResultsOutputItemInput = {
    categories?: string[];
    results: FinanceResultInput[];
    tickers?: string[] | null;
    type: "finance_results";
};
export type FinanceResultsOutputItemOutput = {
    categories?: string[];
    results: FinanceResultOutput[];
    tickers?: string[] | null;
    type: "finance_results";
};
export type FinanceSearchToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    type: "finance_search";
};
export type FinanceSearchToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    type: "finance_search";
};
export type FunctionCallInputInput = {
    arguments: string;
    call_id: string;
    caller?: ProgramToolCallerInput;
    name: string;
    thought_signature?: string;
    type: "function_call";
};
export type FunctionCallInputOutput = {
    arguments: string;
    call_id: string;
    caller?: ProgramToolCallerOutput;
    name: string;
    thought_signature?: string;
    type: "function_call";
};
export type FunctionCallOutputImagePartInput = {
    detail?: ("low" | "high" | "auto") | null;
    image_url: string;
    type: "input_image";
};
export type FunctionCallOutputImagePartOutput = {
    detail?: ("low" | "high" | "auto") | null;
    image_url: string;
    type: "input_image";
};
export type FunctionCallOutputInputInput = {
    call_id: string;
    caller?: ProgramToolCallerInput;
    id?: string | null;
    name?: string;
    output: string | (FunctionCallOutputTextPartInput | FunctionCallOutputImagePartInput)[];
    status?: ("in_progress" | "completed" | "incomplete") | null;
    thought_signature?: string;
    type: "function_call_output";
};
export type FunctionCallOutputInputOutput = {
    call_id: string;
    caller?: ProgramToolCallerOutput;
    id?: string | null;
    name?: string;
    output: string | (FunctionCallOutputTextPartOutput | FunctionCallOutputImagePartOutput)[];
    status?: ("in_progress" | "completed" | "incomplete") | null;
    thought_signature?: string;
    type: "function_call_output";
};
export type FunctionCallOutputItemInput = {
    arguments: string;
    call_id: string;
    caller?: ProgramToolCallerInput;
    id: string;
    name: string;
    status: StatusInput;
    thought_signature?: string;
    type: "function_call";
};
export type FunctionCallOutputItemOutput = {
    arguments: string;
    call_id: string;
    caller?: ProgramToolCallerOutput;
    id: string;
    name: string;
    status: StatusOutput;
    thought_signature?: string;
    type: "function_call";
};
export type FunctionCallOutputTextPartInput = {
    text: string;
    type: "input_text";
};
export type FunctionCallOutputTextPartOutput = {
    text: string;
    type: "input_text";
};
export type FunctionSpecInput = {
    description: string;
    name: string;
    parameters: ParameterSpecInput;
    strict?: boolean | null;
};
export type FunctionSpecOutput = {
    description: string;
    name: string;
    parameters: ParameterSpecOutput;
    strict?: boolean | null;
};
export type FunctionToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    description?: string;
    name: string;
    output_schema?: {} & Record<string, unknown>;
    parameters?: {} & Record<string, unknown>;
    strict?: boolean;
    type: "function";
};
export type FunctionToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    description?: string;
    name: string;
    output_schema?: {} & Record<string, unknown>;
    parameters?: {} & Record<string, unknown>;
    strict?: boolean;
    type: "function";
};
export type HTTPValidationErrorInput = {
    detail?: ValidationErrorInput[];
};
export type HTTPValidationErrorOutput = {
    detail?: ValidationErrorOutput[];
};
export type ImageResultInput = {
    height: number;
    image_url: string;
    origin_url: string;
    title?: string;
    width: number;
};
export type ImageResultOutput = {
    height: number;
    image_url: string;
    origin_url: string;
    title?: string;
    width: number;
};
export type ImageSearchFiltersInput = {
    domain_filter?: string[];
    format_filter?: ("bmp" | "gif" | "jpeg" | "png" | "webp" | "svg")[];
    safe_search?: boolean;
};
export type ImageSearchFiltersOutput = {
    domain_filter?: string[];
    format_filter?: ("bmp" | "gif" | "jpeg" | "png" | "webp" | "svg")[];
    safe_search?: boolean;
};
export type ImageSearchQueriesEventInput = {
    call_id: string;
    queries: string[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.image_search_queries";
};
export type ImageSearchQueriesEventOutput = {
    call_id: string;
    queries: string[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.image_search_queries";
};
export type ImageSearchResultsEventInput = {
    call_id: string;
    results: ImageResultInput[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.image_search_results";
    usage?: ResponsesUsageInput;
};
export type ImageSearchResultsEventOutput = {
    call_id: string;
    results: ImageResultOutput[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.image_search_results";
    usage?: ResponsesUsageOutput;
};
export type ImageSearchResultsOutputItemInput = {
    error?: string;
    queries?: string[];
    results: ImageResultInput[];
    type: "image_search_results";
};
export type ImageSearchResultsOutputItemOutput = {
    error?: string;
    queries?: string[];
    results: ImageResultOutput[];
    type: "image_search_results";
};
export type ImageSearchToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    filters?: ImageSearchFiltersInput;
    max_results?: number;
    type: "image_search";
};
export type ImageSearchToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    filters?: ImageSearchFiltersOutput;
    max_results?: number;
    type: "image_search";
};
export type InlineSkillInput = {
    description: string;
    instructions: string;
    name: string;
    type: "inline";
};
export type InlineSkillOutput = {
    description: string;
    instructions: string;
    name: string;
    type: "inline";
};
export type InputInput = string | InputItemInput[];
export type InputOutput = string | InputItemOutput[];
export type InputContentInput = string | InputContentPartInput[];
export type InputContentOutput = string | InputContentPartOutput[];
export type InputContentPartInput = {
    file_data?: string;
    file_url?: string;
    filename?: string;
    image_url?: string;
    prompt_cache_breakpoint?: PromptCacheBreakpointInput;
    text?: string;
    type: "input_text" | "input_image" | "input_file";
};
export type InputContentPartOutput = {
    file_data?: string;
    file_url?: string;
    filename?: string;
    image_url?: string;
    prompt_cache_breakpoint?: PromptCacheBreakpointOutput;
    text?: string;
    type: "input_text" | "input_image" | "input_file";
};
export type InputItemInput = ProgramOutputItemInput | ProgramResultOutputItemInput | InputMessageInput | FunctionCallOutputInputInput | FunctionCallInputInput | ReasoningInputItemInput | McpApprovalResponseInputInput | McpApprovalRequestInputInput | McpCallInputInput | McpListToolsInputInput;
export type InputItemOutput = ProgramOutputItemOutput | ProgramResultOutputItemOutput | InputMessageOutput | FunctionCallOutputInputOutput | FunctionCallInputOutput | ReasoningInputItemOutput | McpApprovalResponseInputOutput | McpApprovalRequestInputOutput | McpCallInputOutput | McpListToolsInputOutput;
export type InputMessageInput = {
    content: InputContentInput;
    role: "user" | "assistant" | "system" | "developer";
    type?: "message";
};
export type InputMessageOutput = {
    content: InputContentOutput;
    role: "user" | "assistant" | "system" | "developer";
    type?: "message";
};
export type InputTokensDetailsInput = {
    cache_creation_input_tokens?: number;
    cache_read_input_tokens?: number;
    cached_tokens: number;
};
export type InputTokensDetailsOutput = {
    cache_creation_input_tokens?: number;
    cache_read_input_tokens?: number;
    cached_tokens: number;
};
export type JSONSchemaInput = {
    description?: string | null;
    name?: string | null;
    schema: {} & Record<string, unknown>;
    strict?: boolean | null;
};
export type JSONSchemaOutput = {
    description?: string | null;
    name?: string | null;
    schema: {} & Record<string, unknown>;
    strict?: boolean | null;
};
export type JSONSchemaFormatInput = {
    description?: string;
    name: string;
    schema: {} & Record<string, unknown>;
    strict?: boolean;
};
export type JSONSchemaFormatOutput = {
    description?: string;
    name: string;
    schema: {} & Record<string, unknown>;
    strict?: boolean;
};
export type ListAsyncApiChatCompletionsResponseInput = {
    next_token?: string | null;
    requests: AsyncApiChatCompletionsResponseSummaryInput[];
};
export type ListAsyncApiChatCompletionsResponseOutput = {
    next_token?: string | null;
    requests: AsyncApiChatCompletionsResponseSummaryOutput[];
};
export type ManagedSkillInput = {
    created_at?: Date;
    description?: string;
    latest_revision?: string;
    name?: string;
    revision?: string;
    skill_id: string;
    updated_at?: Date;
};
export type ManagedSkillOutput = {
    created_at?: string;
    description?: string;
    latest_revision?: string;
    name?: string;
    revision?: string;
    skill_id: string;
    updated_at?: string;
};
export type McpApprovalRequestInputInput = {
    arguments: string;
    connector_id?: string;
    id: string;
    name: string;
    server_label: string;
    thought_signature?: string;
    type: "mcp_approval_request";
};
export type McpApprovalRequestInputOutput = {
    arguments: string;
    connector_id?: string;
    id: string;
    name: string;
    server_label: string;
    thought_signature?: string;
    type: "mcp_approval_request";
};
export type McpApprovalRequestOutputItemInput = {
    arguments: string;
    connector_id?: string;
    id: string;
    name: string;
    server_label: string;
    thought_signature?: string;
    type: "mcp_approval_request";
};
export type McpApprovalRequestOutputItemOutput = {
    arguments: string;
    connector_id?: string;
    id: string;
    name: string;
    server_label: string;
    thought_signature?: string;
    type: "mcp_approval_request";
};
export type McpApprovalResponseInputInput = {
    approval_request_id: string;
    approve: boolean;
    id?: string | null;
    reason?: string | null;
    type: "mcp_approval_response";
};
export type McpApprovalResponseInputOutput = {
    approval_request_id: string;
    approve: boolean;
    id?: string | null;
    reason?: string | null;
    type: "mcp_approval_response";
};
export type McpCallInputInput = {
    approval_request_id?: string | null;
    arguments: string;
    connector_id?: string;
    error?: string | null;
    id: string;
    name: string;
    output?: string;
    server_label: string;
    type: "mcp_call";
};
export type McpCallInputOutput = {
    approval_request_id?: string | null;
    arguments: string;
    connector_id?: string;
    error?: string | null;
    id: string;
    name: string;
    output?: string;
    server_label: string;
    type: "mcp_call";
};
export type McpCallOutputItemInput = {
    approval_request_id?: string | null;
    arguments: string;
    connector_id?: string;
    error?: string | null;
    id: string;
    name: string;
    output?: string;
    server_label: string;
    type: "mcp_call";
};
export type McpCallOutputItemOutput = {
    approval_request_id?: string | null;
    arguments: string;
    connector_id?: string;
    error?: string | null;
    id: string;
    name: string;
    output?: string;
    server_label: string;
    type: "mcp_call";
};
export type McpListToolsInputInput = {
    error?: string | null;
    id?: string;
    server_label?: string;
    tools?: McpToolDefInput[];
    type: "mcp_list_tools";
};
export type McpListToolsInputOutput = {
    error?: string | null;
    id?: string;
    server_label?: string;
    tools?: McpToolDefOutput[];
    type: "mcp_list_tools";
};
export type McpListToolsOutputItemInput = {
    connector_id?: string;
    error?: string;
    id: string;
    server_label: string;
    tools: McpToolDefInput[];
    type: "mcp_list_tools";
};
export type McpListToolsOutputItemOutput = {
    connector_id?: string;
    error?: string;
    id: string;
    server_label: string;
    tools: McpToolDefOutput[];
    type: "mcp_list_tools";
};
export type McpToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    allowed_tools?: string[];
    authorization?: string;
    defer_loading?: boolean;
    headers?: {} & Record<string, string>;
    require_approval?: RequireApprovalInput;
    server_label: string;
    server_url: string;
    type: "mcp";
};
export type McpToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    allowed_tools?: string[];
    authorization?: string;
    defer_loading?: boolean;
    headers?: {} & Record<string, string>;
    require_approval?: RequireApprovalOutput;
    server_label: string;
    server_url: string;
    type: "mcp";
};
export type McpToolDefInput = {
    annotations?: ({
        read_only?: boolean;
    } & Record<string, unknown>) | null;
    description?: string;
    input_schema: {} & Record<string, unknown>;
    name: string;
};
export type McpToolDefOutput = {
    annotations?: ({
        read_only?: boolean;
    } & Record<string, unknown>) | null;
    description?: string;
    input_schema: {} & Record<string, unknown>;
    name: string;
};
export type MessageOutputItemInput = {
    content: ContentPartInput[];
    id: string;
    role: RoleTypeInput;
    status: StatusInput;
    type: "message";
};
export type MessageOutputItemOutput = {
    content: ContentPartOutput[];
    id: string;
    role: RoleTypeOutput;
    status: StatusOutput;
    type: "message";
};
export type ModelInput = {
    created: number;
    id: string;
    object: "model";
    owned_by: string;
    pricing?: ModelPricingInput;
};
export type ModelOutput = {
    created: number;
    id: string;
    object: "model";
    owned_by: string;
    pricing?: ModelPricingOutput;
};
export type ModelListInput = {
    data: ModelInput[];
    object: "list";
};
export type ModelListOutput = {
    data: ModelOutput[];
    object: "list";
};
export type ModelPricingInput = {
    cache_read?: number;
    cache_write?: number;
    input: number;
    output: number;
    unit: "usd_per_1m_tokens";
};
export type ModelPricingOutput = {
    cache_read?: number;
    cache_write?: number;
    input: number;
    output: number;
    unit: "usd_per_1m_tokens";
};
export type MonitorInput = {
    allow_backfill?: boolean;
    created_at: MonitorTimestampInput;
    current_run_id?: string;
    goal: string;
    id: string;
    last_run?: MonitorLastRunInput;
    metadata: MonitorMetadataInput;
    name: string;
    next_run_at?: MonitorTimestampInput;
    object: "monitor";
    pause_reason?: MonitorPauseReasonInput;
    schedule: MonitorScheduleInput;
    status: MonitorStatusInput;
    targets: MonitorTargetInput[];
    updated_at: MonitorTimestampInput;
    webhook?: MonitorWebhookInput;
};
export type MonitorOutput = {
    allow_backfill?: boolean;
    created_at: MonitorTimestampOutput;
    current_run_id?: string;
    goal: string;
    id: string;
    last_run?: MonitorLastRunOutput;
    metadata: MonitorMetadataOutput;
    name: string;
    next_run_at?: MonitorTimestampOutput;
    object: "monitor";
    pause_reason?: MonitorPauseReasonOutput;
    schedule: MonitorScheduleOutput;
    status: MonitorStatusOutput;
    targets: MonitorTargetOutput[];
    updated_at: MonitorTimestampOutput;
    webhook?: MonitorWebhookOutput;
};
export type MonitorAgentFiltersInput = {
    exclude_domains: MonitorDomainInput[];
    freshness: MonitorFreshnessInput[];
    include_domains: MonitorDomainInput[];
};
export type MonitorAgentFiltersOutput = {
    exclude_domains: MonitorDomainOutput[];
    freshness: MonitorFreshnessOutput[];
    include_domains: MonitorDomainOutput[];
};
export type MonitorAgentFiltersRequestInput = {
    exclude_domains?: string[];
    freshness?: MonitorFreshnessInput[];
    include_domains?: string[];
};
export type MonitorAgentFiltersRequestOutput = {
    exclude_domains?: string[];
    freshness?: MonitorFreshnessOutput[];
    include_domains?: string[];
};
export type MonitorAgentProfileReferenceInput = {
    id: string;
    type: "custom";
    version?: string;
};
export type MonitorAgentProfileReferenceOutput = {
    id: string;
    type: "custom";
    version?: string;
};
export type MonitorAgentSourceInput = {
    published_at?: MonitorTimestampInput;
    title?: string;
    url: string;
};
export type MonitorAgentSourceOutput = {
    published_at?: MonitorTimestampOutput;
    title?: string;
    url: string;
};
export type MonitorAgentTargetInput = {
    effort?: string;
    filters: MonitorAgentFiltersInput;
    input: string;
    profile?: MonitorAgentProfileReferenceInput;
    type: "agent";
};
export type MonitorAgentTargetOutput = {
    effort?: string;
    filters: MonitorAgentFiltersOutput;
    input: string;
    profile?: MonitorAgentProfileReferenceOutput;
    type: "agent";
};
export type MonitorAgentTargetRequestInput = {
    effort?: string;
    filters?: MonitorAgentFiltersRequestInput;
    input: string;
    profile?: MonitorAgentProfileReferenceInput;
    type: "agent";
};
export type MonitorAgentTargetRequestOutput = {
    effort?: string;
    filters?: MonitorAgentFiltersRequestOutput;
    input: string;
    profile?: MonitorAgentProfileReferenceOutput;
    type: "agent";
};
export type MonitorAgentUpdateChangeInput = {
    confidence: number;
    id: MonitorChangeIdInput;
    sources: MonitorAgentSourceInput[];
    text: string;
    title: string;
    type: "agent_update";
    url?: string;
};
export type MonitorAgentUpdateChangeOutput = {
    confidence: number;
    id: MonitorChangeIdOutput;
    sources: MonitorAgentSourceOutput[];
    text: string;
    title: string;
    type: "agent_update";
    url?: string;
};
export type MonitorChangeInput = MonitorSearchResultChangeInput | MonitorPageChangeInput | MonitorAgentUpdateChangeInput;
export type MonitorChangeOutput = MonitorSearchResultChangeOutput | MonitorPageChangeOutput | MonitorAgentUpdateChangeOutput;
export type MonitorChangeIdInput = string;
export type MonitorChangeIdOutput = string;
export type MonitorChangesDetectedEventInput = {
    data: MonitorRunEventDataInput;
    id: MonitorEventIdInput;
    object: MonitorEventObjectInput;
    timestamp: MonitorTimestampInput;
    type: "monitor.changes.detected";
};
export type MonitorChangesDetectedEventOutput = {
    data: MonitorRunEventDataOutput;
    id: MonitorEventIdOutput;
    object: MonitorEventObjectOutput;
    timestamp: MonitorTimestampOutput;
    type: "monitor.changes.detected";
};
export type MonitorCreatedEventInput = {
    data: MonitorRunEventDataInput;
    id: MonitorEventIdInput;
    object: MonitorEventObjectInput;
    timestamp: MonitorTimestampInput;
    type: "monitor.created";
};
export type MonitorCreatedEventOutput = {
    data: MonitorRunEventDataOutput;
    id: MonitorEventIdOutput;
    object: MonitorEventObjectOutput;
    timestamp: MonitorTimestampOutput;
    type: "monitor.created";
};
export type MonitorCronScheduleInput = {
    cron: string;
    timezone: string;
    type: "cron";
};
export type MonitorCronScheduleOutput = {
    cron: string;
    timezone: string;
    type: "cron";
};
export type MonitorCronScheduleRequestInput = {
    cron: string;
    timezone?: string;
    type: "cron";
};
export type MonitorCronScheduleRequestOutput = {
    cron: string;
    timezone?: string;
    type: "cron";
};
export type MonitorCurrencyInput = "USD";
export type MonitorCurrencyOutput = "USD";
export type MonitorDiffInput = {
    added_lines: number;
    removed_lines: number;
    truncated: boolean;
    unified: string;
};
export type MonitorDiffOutput = {
    added_lines: number;
    removed_lines: number;
    truncated: boolean;
    unified: string;
};
export type MonitorDomainInput = string;
export type MonitorDomainOutput = string;
export type MonitorEventInput = MonitorChangesDetectedEventInput | MonitorRunCompletedEventInput | MonitorPausedEventInput | MonitorCreatedEventInput | MonitorWebhookTestEventInput;
export type MonitorEventOutput = MonitorChangesDetectedEventOutput | MonitorRunCompletedEventOutput | MonitorPausedEventOutput | MonitorCreatedEventOutput | MonitorWebhookTestEventOutput;
export type MonitorEventIdInput = string;
export type MonitorEventIdOutput = string;
export type MonitorEventObjectInput = "event";
export type MonitorEventObjectOutput = "event";
export type MonitorEventTypeInput = "monitor.changes.detected" | "monitor.run.completed" | "monitor.paused" | "monitor.created";
export type MonitorEventTypeOutput = "monitor.changes.detected" | "monitor.run.completed" | "monitor.paused" | "monitor.created";
export type MonitorFreshnessInput = "published" | "updated";
export type MonitorFreshnessOutput = "published" | "updated";
export type MonitorIntervalScheduleInput = {
    interval: string;
    type: "interval";
};
export type MonitorIntervalScheduleOutput = {
    interval: string;
    type: "interval";
};
export type MonitorIntervalScheduleRequestInput = {
    interval: string;
    type: "interval";
};
export type MonitorIntervalScheduleRequestOutput = {
    interval: string;
    type: "interval";
};
export type MonitorJudgeInput = {
    threshold?: number;
};
export type MonitorJudgeOutput = {
    threshold?: number;
};
export type MonitorJudgeRequestInput = {
    threshold?: number;
};
export type MonitorJudgeRequestOutput = {
    threshold?: number;
};
export type MonitorLastRunInput = {
    change_count: number;
    finished_at: MonitorTimestampInput;
    id: string;
    status: MonitorRunStatusInput;
};
export type MonitorLastRunOutput = {
    change_count: number;
    finished_at: MonitorTimestampOutput;
    id: string;
    status: MonitorRunStatusOutput;
};
export type MonitorListInput = {
    data: MonitorInput[];
    has_more: boolean;
    object: "list";
};
export type MonitorListOutput = {
    data: MonitorOutput[];
    has_more: boolean;
    object: "list";
};
export type MonitorMetadataInput = {} & Record<string, string>;
export type MonitorMetadataOutput = {} & Record<string, string>;
export type MonitorPageChangeInput = {
    confidence: number;
    diff: MonitorDiffInput;
    fetched_at: MonitorTimestampInput;
    id: MonitorChangeIdInput;
    previous_fetched_at: MonitorTimestampInput;
    title?: string;
    type: "page_change";
    url: string;
};
export type MonitorPageChangeOutput = {
    confidence: number;
    diff: MonitorDiffOutput;
    fetched_at: MonitorTimestampOutput;
    id: MonitorChangeIdOutput;
    previous_fetched_at: MonitorTimestampOutput;
    title?: string;
    type: "page_change";
    url: string;
};
export type MonitorPageTargetInput = {
    judge?: MonitorJudgeInput;
    type: "page";
    url: string;
};
export type MonitorPageTargetOutput = {
    judge?: MonitorJudgeOutput;
    type: "page";
    url: string;
};
export type MonitorPageTargetErrorInput = {
    code: MonitorTargetErrorCodeInput;
    message: string;
    status_code?: number;
    type: "page";
    url: string;
};
export type MonitorPageTargetErrorOutput = {
    code: MonitorTargetErrorCodeOutput;
    message: string;
    status_code?: number;
    type: "page";
    url: string;
};
export type MonitorPageTargetRequestInput = {
    judge?: MonitorJudgeRequestInput;
    type: "page";
    url: string;
};
export type MonitorPageTargetRequestOutput = {
    judge?: MonitorJudgeRequestOutput;
    type: "page";
    url: string;
};
export type MonitorPausedEventInput = {
    data: MonitorPausedEventDataInput;
    id: MonitorEventIdInput;
    object: MonitorEventObjectInput;
    timestamp: MonitorTimestampInput;
    type: "monitor.paused";
};
export type MonitorPausedEventOutput = {
    data: MonitorPausedEventDataOutput;
    id: MonitorEventIdOutput;
    object: MonitorEventObjectOutput;
    timestamp: MonitorTimestampOutput;
    type: "monitor.paused";
};
export type MonitorPausedEventDataInput = {
    monitor: PausedEventMonitorInput;
    run?: MonitorRunInput;
};
export type MonitorPausedEventDataOutput = {
    monitor: PausedEventMonitorOutput;
    run?: MonitorRunOutput;
};
export type MonitorPauseReasonInput = "user" | "insufficient_credits" | "org_policy" | "webhook_failing" | "source_failing";
export type MonitorPauseReasonOutput = "user" | "insufficient_credits" | "org_policy" | "webhook_failing" | "source_failing";
export type MonitorRunInput = {
    changes: MonitorChangeInput[];
    counts: MonitorRunCountsInput;
    created_at: MonitorTimestampInput;
    error?: MonitorRunErrorInput;
    finished_at?: MonitorTimestampInput;
    id: string;
    monitor_id: string;
    object: "monitor.run";
    status: MonitorRunStatusInput;
    target_errors: MonitorTargetErrorInput[];
    trigger: MonitorRunTriggerInput;
    usage: MonitorRunUsageInput;
    window?: MonitorRunWindowInput;
};
export type MonitorRunOutput = {
    changes: MonitorChangeOutput[];
    counts: MonitorRunCountsOutput;
    created_at: MonitorTimestampOutput;
    error?: MonitorRunErrorOutput;
    finished_at?: MonitorTimestampOutput;
    id: string;
    monitor_id: string;
    object: "monitor.run";
    status: MonitorRunStatusOutput;
    target_errors: MonitorTargetErrorOutput[];
    trigger: MonitorRunTriggerOutput;
    usage: MonitorRunUsageOutput;
    window?: MonitorRunWindowOutput;
};
export type MonitorRunCompletedEventInput = {
    data: MonitorRunEventDataInput;
    id: MonitorEventIdInput;
    object: MonitorEventObjectInput;
    timestamp: MonitorTimestampInput;
    type: "monitor.run.completed";
};
export type MonitorRunCompletedEventOutput = {
    data: MonitorRunEventDataOutput;
    id: MonitorEventIdOutput;
    object: MonitorEventObjectOutput;
    timestamp: MonitorTimestampOutput;
    type: "monitor.run.completed";
};
export type MonitorRunCostInput = {
    currency: MonitorCurrencyInput;
    total_cost: number;
};
export type MonitorRunCostOutput = {
    currency: MonitorCurrencyOutput;
    total_cost: number;
};
export type MonitorRunCountsInput = {
    candidates: number;
    changes: number;
    errors: number;
};
export type MonitorRunCountsOutput = {
    candidates: number;
    changes: number;
    errors: number;
};
export type MonitorRunErrorInput = {
    code?: MonitorRunFailureCodeInput;
    message: string;
    skip_reason?: MonitorPauseReasonInput;
};
export type MonitorRunErrorOutput = {
    code?: MonitorRunFailureCodeOutput;
    message: string;
    skip_reason?: MonitorPauseReasonOutput;
};
export type MonitorRunEventDataInput = {
    monitor: EventMonitorInput;
    run: MonitorRunInput;
};
export type MonitorRunEventDataOutput = {
    monitor: EventMonitorOutput;
    run: MonitorRunOutput;
};
export type MonitorRunFailureCodeInput = "gate_unavailable" | "detect_failed" | "judge_failed" | "source_failed" | "notify_failed" | "timed_out";
export type MonitorRunFailureCodeOutput = "gate_unavailable" | "detect_failed" | "judge_failed" | "source_failed" | "notify_failed" | "timed_out";
export type MonitorRunListInput = {
    data: MonitorRunInput[];
    has_more: boolean;
    object: "list";
};
export type MonitorRunListOutput = {
    data: MonitorRunOutput[];
    has_more: boolean;
    object: "list";
};
export type MonitorRunStatusInput = "queued" | "running" | "succeeded" | "failed" | "skipped";
export type MonitorRunStatusOutput = "queued" | "running" | "succeeded" | "failed" | "skipped";
export type MonitorRunTriggerInput = "schedule" | "manual";
export type MonitorRunTriggerOutput = "schedule" | "manual";
export type MonitorRunUsageInput = {
    cost: MonitorRunCostInput;
    fetched_urls: number;
};
export type MonitorRunUsageOutput = {
    cost: MonitorRunCostOutput;
    fetched_urls: number;
};
export type MonitorRunWindowInput = {
    from: MonitorTimestampInput;
    to: MonitorTimestampInput;
};
export type MonitorRunWindowOutput = {
    from: MonitorTimestampOutput;
    to: MonitorTimestampOutput;
};
export type MonitorScheduleInput = MonitorIntervalScheduleInput | MonitorCronScheduleInput;
export type MonitorScheduleOutput = MonitorIntervalScheduleOutput | MonitorCronScheduleOutput;
export type MonitorScheduleRequestInput = MonitorIntervalScheduleRequestInput | MonitorCronScheduleRequestInput;
export type MonitorScheduleRequestOutput = MonitorIntervalScheduleRequestOutput | MonitorCronScheduleRequestOutput;
export type MonitorSearchFiltersInput = {
    exclude_domains: MonitorDomainInput[];
    freshness: MonitorFreshnessInput[];
    include_domains: MonitorDomainInput[];
};
export type MonitorSearchFiltersOutput = {
    exclude_domains: MonitorDomainOutput[];
    freshness: MonitorFreshnessOutput[];
    include_domains: MonitorDomainOutput[];
};
export type MonitorSearchFiltersRequestInput = {
    exclude_domains?: string[];
    freshness?: MonitorFreshnessInput[];
    include_domains?: string[];
};
export type MonitorSearchFiltersRequestOutput = {
    exclude_domains?: string[];
    freshness?: MonitorFreshnessOutput[];
    include_domains?: string[];
};
export type MonitorSearchResultChangeInput = {
    confidence: number;
    id: MonitorChangeIdInput;
    last_updated_at?: MonitorTimestampInput;
    published_at?: MonitorTimestampInput;
    snippet?: string;
    title?: string;
    type: "search_result";
    url: string;
};
export type MonitorSearchResultChangeOutput = {
    confidence: number;
    id: MonitorChangeIdOutput;
    last_updated_at?: MonitorTimestampOutput;
    published_at?: MonitorTimestampOutput;
    snippet?: string;
    title?: string;
    type: "search_result";
    url: string;
};
export type MonitorSearchTargetInput = {
    filters: MonitorSearchFiltersInput;
    judge?: MonitorJudgeInput;
    max_results: number;
    query: string;
    type: "search";
};
export type MonitorSearchTargetOutput = {
    filters: MonitorSearchFiltersOutput;
    judge?: MonitorJudgeOutput;
    max_results: number;
    query: string;
    type: "search";
};
export type MonitorSearchTargetRequestInput = {
    filters?: MonitorSearchFiltersRequestInput;
    judge?: MonitorJudgeRequestInput;
    max_results?: number;
    query: string;
    type: "search";
};
export type MonitorSearchTargetRequestOutput = {
    filters?: MonitorSearchFiltersRequestOutput;
    judge?: MonitorJudgeRequestOutput;
    max_results?: number;
    query: string;
    type: "search";
};
export type MonitorStatusInput = "active" | "paused";
export type MonitorStatusOutput = "active" | "paused";
export type MonitorTargetInput = MonitorSearchTargetInput | MonitorPageTargetInput | MonitorAgentTargetInput;
export type MonitorTargetOutput = MonitorSearchTargetOutput | MonitorPageTargetOutput | MonitorAgentTargetOutput;
export type MonitorTargetErrorInput = MonitorPageTargetErrorInput;
export type MonitorTargetErrorOutput = MonitorPageTargetErrorOutput;
export type MonitorTargetErrorCodeInput = "invalid_url" | "blocked" | "no_content" | "load_failed" | "timeout" | "fetch_unavailable" | "http_status";
export type MonitorTargetErrorCodeOutput = "invalid_url" | "blocked" | "no_content" | "load_failed" | "timeout" | "fetch_unavailable" | "http_status";
export type MonitorTargetRequestInput = MonitorSearchTargetRequestInput | MonitorPageTargetRequestInput | MonitorAgentTargetRequestInput;
export type MonitorTargetRequestOutput = MonitorSearchTargetRequestOutput | MonitorPageTargetRequestOutput | MonitorAgentTargetRequestOutput;
export type MonitorTargetsInput = MonitorTargetRequestInput[];
export type MonitorTargetsOutput = MonitorTargetRequestOutput[];
export type MonitorTimestampInput = Date;
export type MonitorTimestampOutput = string;
export type MonitorWebhookInput = {
    events: MonitorEventTypeInput[];
    secret?: MonitorWebhookSecretInput;
    url: string;
};
export type MonitorWebhookOutput = {
    events: MonitorEventTypeOutput[];
    secret?: MonitorWebhookSecretOutput;
    url: string;
};
export type MonitorWebhookRequestInput = {
    events?: MonitorEventTypeInput[];
    secret?: MonitorWebhookSecretInput;
    url: string;
} | null;
export type MonitorWebhookRequestOutput = {
    events?: MonitorEventTypeOutput[];
    secret?: MonitorWebhookSecretOutput;
    url: string;
} | null;
export type MonitorWebhookSecretInput = string;
export type MonitorWebhookSecretOutput = string;
export type MonitorWebhookTestInput = {
    delivered: boolean;
    duration_ms: number;
    error?: MonitorWebhookTestErrorInput;
    event_id: string;
    object: "monitor.webhook_test";
    status_code?: number;
};
export type MonitorWebhookTestOutput = {
    delivered: boolean;
    duration_ms: number;
    error?: MonitorWebhookTestErrorOutput;
    event_id: string;
    object: "monitor.webhook_test";
    status_code?: number;
};
export type MonitorWebhookTestErrorInput = "http_status" | "timeout" | "network_error" | "tls_certificate" | "blocked_address" | "invalid_url" | "send_failed";
export type MonitorWebhookTestErrorOutput = "http_status" | "timeout" | "network_error" | "tls_certificate" | "blocked_address" | "invalid_url" | "send_failed";
export type MonitorWebhookTestEventInput = {
    data: MonitorWebhookTestEventDataInput;
    id: MonitorEventIdInput;
    object: MonitorEventObjectInput;
    timestamp: MonitorTimestampInput;
    type: "monitor.webhook.test";
};
export type MonitorWebhookTestEventOutput = {
    data: MonitorWebhookTestEventDataOutput;
    id: MonitorEventIdOutput;
    object: MonitorEventObjectOutput;
    timestamp: MonitorTimestampOutput;
    type: "monitor.webhook.test";
};
export type MonitorWebhookTestEventDataInput = {
    monitor: EventMonitorInput;
};
export type MonitorWebhookTestEventDataOutput = {
    monitor: EventMonitorOutput;
};
export type NamespaceToolInput = {
    description: string;
    name: string;
    tools: NamespaceToolDefInput[];
    type: "namespace";
};
export type NamespaceToolOutput = {
    description: string;
    name: string;
    tools: NamespaceToolDefOutput[];
    type: "namespace";
};
export type NamespaceToolDefInput = {
    description?: string;
    name: string;
    parameters?: {} & Record<string, unknown>;
    type: "function";
};
export type NamespaceToolDefOutput = {
    description?: string;
    name: string;
    parameters?: {} & Record<string, unknown>;
    type: "function";
};
export type OutputItemInput = MessageOutputItemInput | SearchResultsOutputItemInput | ImageSearchResultsOutputItemInput | PeopleSearchResultsOutputItemInput | FinanceResultsOutputItemInput | FetchUrlResultsOutputItemInput | FunctionCallOutputItemInput | ProgramOutputItemInput | ProgramResultOutputItemInput | McpListToolsOutputItemInput | McpCallOutputItemInput | McpApprovalRequestOutputItemInput | ToolSearchOutputItemInput | SkillLoadedOutputItemInput | SandboxResultsOutputItemInput | SandboxWriteFileOutputItemInput | SandboxReadFileOutputItemInput | SandboxEditFileOutputItemInput | SandboxGrepOutputItemInput | SandboxGlobOutputItemInput | SandboxApplyPatchOutputItemInput | ShareFileOutputItemInput | UnknownOutputItemInput;
export type OutputItemOutput = MessageOutputItemOutput | SearchResultsOutputItemOutput | ImageSearchResultsOutputItemOutput | PeopleSearchResultsOutputItemOutput | FinanceResultsOutputItemOutput | FetchUrlResultsOutputItemOutput | FunctionCallOutputItemOutput | ProgramOutputItemOutput | ProgramResultOutputItemOutput | McpListToolsOutputItemOutput | McpCallOutputItemOutput | McpApprovalRequestOutputItemOutput | ToolSearchOutputItemOutput | SkillLoadedOutputItemOutput | SandboxResultsOutputItemOutput | SandboxWriteFileOutputItemOutput | SandboxReadFileOutputItemOutput | SandboxEditFileOutputItemOutput | SandboxGrepOutputItemOutput | SandboxGlobOutputItemOutput | SandboxApplyPatchOutputItemOutput | ShareFileOutputItemOutput | UnknownOutputItemOutput;
export type OutputItemAddedEventInput = {
    item: OutputItemInput;
    output_index: number;
    sequence_number: number;
    type: "response.output_item.added";
};
export type OutputItemAddedEventOutput = {
    item: OutputItemOutput;
    output_index: number;
    sequence_number: number;
    type: "response.output_item.added";
};
export type OutputItemDoneEventInput = {
    item: OutputItemInput;
    output_index: number;
    sequence_number: number;
    type: "response.output_item.done";
};
export type OutputItemDoneEventOutput = {
    item: OutputItemOutput;
    output_index: number;
    sequence_number: number;
    type: "response.output_item.done";
};
export type OutputTokensDetailsInput = {
    reasoning_tokens: number;
};
export type OutputTokensDetailsOutput = {
    reasoning_tokens: number;
};
export type ParameterSpecInput = {
    additional_properties?: boolean | null;
    properties: {} & Record<string, unknown>;
    required?: string[] | null;
    type: string;
};
export type ParameterSpecOutput = {
    additional_properties?: boolean | null;
    properties: {} & Record<string, unknown>;
    required?: string[] | null;
    type: string;
};
export type PausedEventMonitorInput = {
    id: string;
    metadata: {} & Record<string, string>;
    name: string;
    pause_reason: MonitorPauseReasonInput;
    status: "paused";
};
export type PausedEventMonitorOutput = {
    id: string;
    metadata: {} & Record<string, string>;
    name: string;
    pause_reason: MonitorPauseReasonOutput;
    status: "paused";
};
export type PeopleSearchResultsOutputItemInput = {
    queries?: string[] | null;
    results: SearchResultInput[] | null;
    type: "people_search_results";
};
export type PeopleSearchResultsOutputItemOutput = {
    queries?: string[] | null;
    results: SearchResultOutput[] | null;
    type: "people_search_results";
};
export type PeopleSearchToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    max_tokens?: number;
    max_tokens_per_page?: number;
    type: "people_search";
};
export type PeopleSearchToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    max_tokens?: number;
    max_tokens_per_page?: number;
    type: "people_search";
};
export type ProfileReferenceInput = {
    id: string;
    type: "custom";
    version?: string;
};
export type ProfileReferenceOutput = {
    id: string;
    type: "custom";
    version?: string;
};
export type ProgrammaticToolCallingToolInput = {
    type: "programmatic_tool_calling";
};
export type ProgrammaticToolCallingToolOutput = {
    type: "programmatic_tool_calling";
};
export type ProgramOutputItemInput = {
    call_id: string;
    code: string;
    fingerprint: string;
    id: string;
    type: "program";
};
export type ProgramOutputItemOutput = {
    call_id: string;
    code: string;
    fingerprint: string;
    id: string;
    type: "program";
};
export type ProgramResultOutputItemInput = {
    call_id: string;
    id: string;
    result: string;
    status: "completed" | "incomplete";
    type: "program_output";
};
export type ProgramResultOutputItemOutput = {
    call_id: string;
    id: string;
    result: string;
    status: "completed" | "incomplete";
    type: "program_output";
};
export type ProgramToolCallerInput = {
    caller_id: string;
    type: "program";
};
export type ProgramToolCallerOutput = {
    caller_id: string;
    type: "program";
};
export type PromptCacheBreakpointInput = {
    mode: "explicit";
};
export type PromptCacheBreakpointOutput = {
    mode: "explicit";
};
export type PromptCacheOptionsInput = {
    mode?: "implicit" | "explicit";
    ttl?: string;
};
export type PromptCacheOptionsOutput = {
    mode?: "implicit" | "explicit";
    ttl?: string;
};
export type ReasoningConfigInput = {
    effort?: "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";
};
export type ReasoningConfigOutput = {
    effort?: "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";
};
export type ReasoningInputItemInput = {
    content?: ReasoningTextInputInput[] | null;
    encrypted_content?: string | null;
    id?: string | null;
    status?: "in_progress" | "completed" | "incomplete";
    summary: ReasoningSummaryInputInput[];
    type: "reasoning";
};
export type ReasoningInputItemOutput = {
    content?: ReasoningTextInputOutput[] | null;
    encrypted_content?: string | null;
    id?: string | null;
    status?: "in_progress" | "completed" | "incomplete";
    summary: ReasoningSummaryInputOutput[];
    type: "reasoning";
};
export type ReasoningStartedEventInput = {
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.started";
};
export type ReasoningStartedEventOutput = {
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.started";
};
export type ReasoningStepInputInput = {
    execute_python?: ExecutePythonStepDetailsInput | null;
    fetch_url_content?: FetchUrlContentStepDetailsInput | null;
    thought: string;
    type?: string | null;
    web_search?: WebSearchStepDetailsInput | null;
};
export type ReasoningStepInputOutput = {
    execute_python?: ExecutePythonStepDetailsOutput | null;
    fetch_url_content?: FetchUrlContentStepDetailsOutput | null;
    thought: string;
    type?: string | null;
    web_search?: WebSearchStepDetailsOutput | null;
};
export type ReasoningStepOutputInput = {
    execute_python?: ExecutePythonStepDetailsInput | null;
    fetch_url_content?: FetchUrlContentStepDetailsInput | null;
    thought: string;
    type?: string | null;
    web_search?: WebSearchStepDetailsInput | null;
};
export type ReasoningStepOutputOutput = {
    execute_python?: ExecutePythonStepDetailsOutput | null;
    fetch_url_content?: FetchUrlContentStepDetailsOutput | null;
    thought: string;
    type?: string | null;
    web_search?: WebSearchStepDetailsOutput | null;
};
export type ReasoningStoppedEventInput = {
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.stopped";
};
export type ReasoningStoppedEventOutput = {
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.stopped";
};
export type ReasoningSummaryInputInput = {
    text: string;
    type: "summary_text";
};
export type ReasoningSummaryInputOutput = {
    text: string;
    type: "summary_text";
};
export type ReasoningTextInputInput = {
    text: string;
    type: "reasoning_text";
};
export type ReasoningTextInputOutput = {
    text: string;
    type: "reasoning_text";
};
export type RegexSchemaInput = {
    description?: string | null;
    name?: string | null;
    regex: string;
    strict?: boolean | null;
};
export type RegexSchemaOutput = {
    description?: string | null;
    name?: string | null;
    regex: string;
    strict?: boolean | null;
};
export type RequireApprovalInput = ("always" | "never") | ApprovalFiltersInput | null;
export type RequireApprovalOutput = ("always" | "never") | ApprovalFiltersOutput | null;
export type ResponseCompletedEventInput = {
    response?: ResponsesResponseInput;
    sequence_number: number;
    type: "response.completed";
};
export type ResponseCompletedEventOutput = {
    response?: ResponsesResponseOutput;
    sequence_number: number;
    type: "response.completed";
};
export type ResponseCreatedEventInput = {
    response?: ResponsesResponseInput;
    sequence_number: number;
    type: "response.created";
};
export type ResponseCreatedEventOutput = {
    response?: ResponsesResponseOutput;
    sequence_number: number;
    type: "response.created";
};
export type ResponseFailedEventInput = {
    error: ErrorInfoInput;
    sequence_number: number;
    type: "response.failed";
};
export type ResponseFailedEventOutput = {
    error: ErrorInfoOutput;
    sequence_number: number;
    type: "response.failed";
};
export type ResponseFileInput = {
    bytes: number;
    created_at: number;
    filename: string;
    id: string;
    object: "file";
};
export type ResponseFileOutput = {
    bytes: number;
    created_at: number;
    filename: string;
    id: string;
    object: "file";
};
export type ResponseFileListInput = {
    data: ResponseFileInput[];
    object: "list";
};
export type ResponseFileListOutput = {
    data: ResponseFileOutput[];
    object: "list";
};
export type ResponseFormatInput = {
    json_schema?: JSONSchemaFormatInput;
    type: "json_schema";
};
export type ResponseFormatOutput = {
    json_schema?: JSONSchemaFormatOutput;
    type: "json_schema";
};
export type ResponseFormatJSONSchemaInput = {
    json_schema: JSONSchemaInput;
    type: "json_schema";
};
export type ResponseFormatJSONSchemaOutput = {
    json_schema: JSONSchemaOutput;
    type: "json_schema";
};
export type ResponseFormatRegexInput = {
    regex: RegexSchemaInput;
    type: "regex";
};
export type ResponseFormatRegexOutput = {
    regex: RegexSchemaOutput;
    type: "regex";
};
export type ResponseFormatTextInput = {
    type: "text";
};
export type ResponseFormatTextOutput = {
    type: "text";
};
export type ResponseInProgressEventInput = {
    response?: ResponsesResponseInput;
    sequence_number: number;
    type: "response.in_progress";
};
export type ResponseInProgressEventOutput = {
    response?: ResponsesResponseOutput;
    sequence_number: number;
    type: "response.in_progress";
};
export type ResponseSandboxCreatedEventInput = {
    container_id: string;
    domain: string;
    sequence_number: number;
    type: "response.sandbox.created";
};
export type ResponseSandboxCreatedEventOutput = {
    container_id: string;
    domain: string;
    sequence_number: number;
    type: "response.sandbox.created";
};
export type ResponseSandboxResultsEventInput = {
    call_id: string;
    code: string;
    container_id?: string;
    language: "python" | "bash";
    results: SandboxResultInput[];
    sequence_number: number;
    status: "in_progress" | "completed" | "failed" | "timed_out";
    type: "response.sandbox.results";
};
export type ResponseSandboxResultsEventOutput = {
    call_id: string;
    code: string;
    container_id?: string;
    language: "python" | "bash";
    results: SandboxResultOutput[];
    sequence_number: number;
    status: "in_progress" | "completed" | "failed" | "timed_out";
    type: "response.sandbox.results";
};
export type ResponsesCostInput = {
    cache_creation_cost?: number;
    cache_read_cost?: number;
    currency: CurrencyInput;
    input_cost: number;
    output_cost: number;
    tool_calls_cost?: number;
    tool_calls_cost_details?: {} & Record<string, number>;
    total_cost: number;
};
export type ResponsesCostOutput = {
    cache_creation_cost?: number;
    cache_read_cost?: number;
    currency: CurrencyOutput;
    input_cost: number;
    output_cost: number;
    tool_calls_cost?: number;
    tool_calls_cost_details?: {} & Record<string, number>;
    total_cost: number;
};
export type ResponseSkillLoadedEventInput = {
    name: string;
    sequence_number: number;
    type: "response.skill.loaded";
};
export type ResponseSkillLoadedEventOutput = {
    name: string;
    sequence_number: number;
    type: "response.skill.loaded";
};
export type ResponsesObjectTypeInput = "response";
export type ResponsesObjectTypeOutput = "response";
export type ResponsesRequestInput = {
    background?: boolean | null;
    effort?: string;
    input: InputInput;
    instructions?: string;
    language_preference?: string;
    max_output_tokens?: number;
    max_steps?: number;
    model?: string;
    models?: string[];
    /** @deprecated Use effort instead. If both are supplied, effort takes precedence when non-null. */
    preset?: string;
    previous_response_id?: string;
    profile?: ProfileReferenceInput;
    prompt_cache_key?: string;
    prompt_cache_options?: PromptCacheOptionsInput;
    reasoning?: ReasoningConfigInput;
    response_format?: ResponseFormatInput;
    service_tier?: "auto" | "default" | "flex" | "priority" | "fast";
    skills?: SkillInput[];
    step_budget_reminder?: boolean;
    store?: boolean;
    stream?: boolean;
    temperature?: number;
    tool_choice?: ToolChoiceInput;
    tools?: ToolInput[];
    top_p?: number;
};
export type ResponsesRequestOutput = {
    background?: boolean | null;
    effort?: string;
    input: InputOutput;
    instructions?: string;
    language_preference?: string;
    max_output_tokens?: number;
    max_steps?: number;
    model?: string;
    models?: string[];
    /** @deprecated Use effort instead. If both are supplied, effort takes precedence when non-null. */
    preset?: string;
    previous_response_id?: string;
    profile?: ProfileReferenceOutput;
    prompt_cache_key?: string;
    prompt_cache_options?: PromptCacheOptionsOutput;
    reasoning?: ReasoningConfigOutput;
    response_format?: ResponseFormatOutput;
    service_tier?: "auto" | "default" | "flex" | "priority" | "fast";
    skills?: SkillOutput[];
    step_budget_reminder?: boolean;
    store?: boolean;
    stream?: boolean;
    temperature?: number;
    tool_choice?: ToolChoiceOutput;
    tools?: ToolOutput[];
    top_p?: number;
};
export type ResponsesResponseInput = {
    background?: boolean;
    created_at: number;
    effort?: string;
    error?: ErrorInfoInput;
    id: string;
    model: string;
    object: ResponsesObjectTypeInput;
    output: OutputItemInput[];
    /** @deprecated Use effort instead. Contains the same configuration and version. */
    preset?: string;
    previous_response_id?: string | null;
    prompt_cache_key?: string | null;
    service_tier?: string;
    status: StatusInput;
    store?: boolean;
    usage?: ResponsesUsageInput;
};
export type ResponsesResponseOutput = {
    background?: boolean;
    created_at: number;
    effort?: string;
    error?: ErrorInfoOutput;
    id: string;
    model: string;
    object: ResponsesObjectTypeOutput;
    output: OutputItemOutput[];
    /** @deprecated Use effort instead. Contains the same configuration and version. */
    preset?: string;
    previous_response_id?: string | null;
    prompt_cache_key?: string | null;
    service_tier?: string;
    status: StatusOutput;
    store?: boolean;
    usage?: ResponsesUsageOutput;
};
export type ResponseStreamEventInput = ResponseCreatedEventInput | ResponseInProgressEventInput | ResponseCompletedEventInput | ResponseFailedEventInput | OutputItemAddedEventInput | OutputItemDoneEventInput | TextDeltaEventInput | TextDoneEventInput | ReasoningStartedEventInput | SearchQueriesEventInput | SearchResultsEventInput | ImageSearchQueriesEventInput | ImageSearchResultsEventInput | FetchUrlQueriesEventInput | FetchUrlResultsEventInput | ReasoningStoppedEventInput | ResponseSkillLoadedEventInput | ResponseSandboxCreatedEventInput | ResponseSandboxResultsEventInput;
export type ResponseStreamEventOutput = ResponseCreatedEventOutput | ResponseInProgressEventOutput | ResponseCompletedEventOutput | ResponseFailedEventOutput | OutputItemAddedEventOutput | OutputItemDoneEventOutput | TextDeltaEventOutput | TextDoneEventOutput | ReasoningStartedEventOutput | SearchQueriesEventOutput | SearchResultsEventOutput | ImageSearchQueriesEventOutput | ImageSearchResultsEventOutput | FetchUrlQueriesEventOutput | FetchUrlResultsEventOutput | ReasoningStoppedEventOutput | ResponseSkillLoadedEventOutput | ResponseSandboxCreatedEventOutput | ResponseSandboxResultsEventOutput;
export type ResponsesUsageInput = {
    cost?: ResponsesCostInput;
    input_tokens: number;
    input_tokens_details?: {
        cache_creation_input_tokens?: number;
        cache_read_input_tokens?: number;
        cached_tokens?: number;
    };
    output_tokens: number;
    output_tokens_details?: OutputTokensDetailsInput;
    tool_calls_details?: {} & Record<string, ToolCallDetailsInput>;
    total_tokens: number;
};
export type ResponsesUsageOutput = {
    cost?: ResponsesCostOutput;
    input_tokens: number;
    input_tokens_details?: {
        cache_creation_input_tokens?: number;
        cache_read_input_tokens?: number;
        cached_tokens?: number;
    };
    output_tokens: number;
    output_tokens_details?: OutputTokensDetailsOutput;
    tool_calls_details?: {} & Record<string, ToolCallDetailsOutput>;
    total_tokens: number;
};
export type RoleTypeInput = "assistant";
export type RoleTypeOutput = "assistant";
export type SandboxApplyPatchOutputItemInput = {
    added?: string[];
    call_id: string;
    deleted?: string[];
    error?: string;
    modified?: string[];
    type: "sandbox_apply_patch";
};
export type SandboxApplyPatchOutputItemOutput = {
    added?: string[];
    call_id: string;
    deleted?: string[];
    error?: string;
    modified?: string[];
    type: "sandbox_apply_patch";
};
export type SandboxEditFileOutputItemInput = {
    call_id: string;
    error?: string;
    file_path?: string;
    message?: string;
    type: "sandbox_edit_file";
};
export type SandboxEditFileOutputItemOutput = {
    call_id: string;
    error?: string;
    file_path?: string;
    message?: string;
    type: "sandbox_edit_file";
};
export type SandboxGlobOutputItemInput = {
    call_id: string;
    count?: number;
    error?: string;
    files?: string[];
    truncated?: boolean;
    type: "sandbox_glob";
};
export type SandboxGlobOutputItemOutput = {
    call_id: string;
    count?: number;
    error?: string;
    files?: string[];
    truncated?: boolean;
    type: "sandbox_glob";
};
export type SandboxGrepOutputItemInput = {
    call_id: string;
    count?: number;
    error?: string;
    files?: string[];
    truncated?: boolean;
    type: "sandbox_grep";
};
export type SandboxGrepOutputItemOutput = {
    call_id: string;
    count?: number;
    error?: string;
    files?: string[];
    truncated?: boolean;
    type: "sandbox_grep";
};
export type SandboxReadFileOutputItemInput = {
    call_id: string;
    content?: string;
    error?: string;
    file_path: string;
    start_line?: number;
    total_lines?: number;
    type: "sandbox_read_file";
};
export type SandboxReadFileOutputItemOutput = {
    call_id: string;
    content?: string;
    error?: string;
    file_path: string;
    start_line?: number;
    total_lines?: number;
    type: "sandbox_read_file";
};
export type SandboxResultInput = {
    duration_ms: number;
    exit_code: number;
    status: "in_progress" | "completed" | "failed" | "timed_out";
    stderr: string;
    stdout: string;
};
export type SandboxResultOutput = {
    duration_ms: number;
    exit_code: number;
    status: "in_progress" | "completed" | "failed" | "timed_out";
    stderr: string;
    stdout: string;
};
export type SandboxResultsOutputItemInput = {
    call_id: string;
    code: string;
    container_id?: string;
    language: "python" | "bash";
    results: SandboxResultInput[];
    status: "in_progress" | "completed" | "failed" | "timed_out";
    type: "sandbox_results";
};
export type SandboxResultsOutputItemOutput = {
    call_id: string;
    code: string;
    container_id?: string;
    language: "python" | "bash";
    results: SandboxResultOutput[];
    status: "in_progress" | "completed" | "failed" | "timed_out";
    type: "sandbox_results";
};
export type SandboxToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    type: "sandbox";
};
export type SandboxToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    type: "sandbox";
};
export type SandboxWriteFileOutputItemInput = {
    call_id: string;
    error?: string;
    file_path: string;
    size_bytes?: number;
    type: "sandbox_write_file";
};
export type SandboxWriteFileOutputItemOutput = {
    call_id: string;
    error?: string;
    file_path: string;
    size_bytes?: number;
    type: "sandbox_write_file";
};
export type SearchDomainFilterInput = {
    search_domain_filter?: string[];
};
export type SearchDomainFilterOutput = {
    search_domain_filter?: string[];
};
export type SearchQueriesEventInput = {
    queries: string[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.search_queries";
};
export type SearchQueriesEventOutput = {
    queries: string[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.search_queries";
};
export type SearchRecencyFilterInput = "hour" | "day" | "week" | "month" | "year";
export type SearchRecencyFilterOutput = "hour" | "day" | "week" | "month" | "year";
export type SearchResultInput = {
    date?: string;
    id: number;
    last_updated?: string;
    snippet: string;
    source?: SearchSourceInput;
    title: string;
    url: string;
};
export type SearchResultOutput = {
    date?: string;
    id: number;
    last_updated?: string;
    snippet: string;
    source?: SearchSourceOutput;
    title: string;
    url: string;
};
export type SearchResultsEventInput = {
    results: SearchResultInput[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.search_results";
    usage?: ResponsesUsageInput;
};
export type SearchResultsEventOutput = {
    results: SearchResultOutput[];
    sequence_number: number;
    thought?: string;
    type: "response.reasoning.search_results";
    usage?: ResponsesUsageOutput;
};
export type SearchResultsOutputItemInput = {
    queries?: string[];
    results: SearchResultInput[];
    type: "search_results";
};
export type SearchResultsOutputItemOutput = {
    queries?: string[];
    results: SearchResultOutput[];
    type: "search_results";
};
export type SearchSourceInput = "web";
export type SearchSourceOutput = "web";
export type ShareFileOutputItemInput = {
    call_id: string;
    error?: string;
    file_id?: string;
    filename?: string;
    size_bytes?: number;
    type: "share_file";
    url?: string;
};
export type ShareFileOutputItemOutput = {
    call_id: string;
    error?: string;
    file_id?: string;
    filename?: string;
    size_bytes?: number;
    type: "share_file";
    url?: string;
};
export type SkillInput = BuiltinSkillInput | InlineSkillInput | CustomSkillInput;
export type SkillOutput = BuiltinSkillOutput | InlineSkillOutput | CustomSkillOutput;
export type SkillBundleInput = {
    file: Blob;
};
export type SkillBundleOutput = {
    file: string;
};
export type SkillDownloadInput = {
    download_url: string;
    name?: string;
    revision?: string;
};
export type SkillDownloadOutput = {
    download_url: string;
    name?: string;
    revision?: string;
};
export type SkillListInput = {
    next_page_token?: string;
    skills: SkillSummaryInput[];
};
export type SkillListOutput = {
    next_page_token?: string;
    skills: SkillSummaryOutput[];
};
export type SkillLoadedOutputItemInput = {
    name: string;
    type: "skill_loaded";
};
export type SkillLoadedOutputItemOutput = {
    name: string;
    type: "skill_loaded";
};
export type SkillRevisionInput = {
    created_at?: Date;
    name?: string;
    revision: string;
};
export type SkillRevisionOutput = {
    created_at?: string;
    name?: string;
    revision: string;
};
export type SkillRevisionListInput = {
    next_page_token?: string;
    revisions: SkillRevisionInput[];
};
export type SkillRevisionListOutput = {
    next_page_token?: string;
    revisions: SkillRevisionOutput[];
};
export type SkillSummaryInput = {
    created_at?: Date;
    name?: string;
    revision?: string;
    skill_id: string;
    updated_at?: Date;
};
export type SkillSummaryOutput = {
    created_at?: string;
    name?: string;
    revision?: string;
    skill_id: string;
    updated_at?: string;
};
export type StatusInput = "completed" | "failed" | "in_progress" | "queued" | "cancelled" | "requires_action";
export type StatusOutput = "completed" | "failed" | "in_progress" | "queued" | "cancelled" | "requires_action";
export type TextDeltaEventInput = {
    content_index: number;
    delta: string;
    item_id: string;
    output_index: number;
    sequence_number: number;
    type: "response.output_text.delta";
};
export type TextDeltaEventOutput = {
    content_index: number;
    delta: string;
    item_id: string;
    output_index: number;
    sequence_number: number;
    type: "response.output_text.delta";
};
export type TextDoneEventInput = {
    content_index: number;
    item_id: string;
    output_index: number;
    sequence_number: number;
    text: string;
    type: "response.output_text.done";
};
export type TextDoneEventOutput = {
    content_index: number;
    item_id: string;
    output_index: number;
    sequence_number: number;
    text: string;
    type: "response.output_text.done";
};
export type ToolInput = ProgrammaticToolCallingToolInput | WebSearchToolInput | ImageSearchToolInput | FetchUrlToolInput | PeopleSearchToolInput | FunctionToolInput | FinanceSearchToolInput | SandboxToolInput | McpToolInput | ConnectorToolInput | BrowserToolInput;
export type ToolOutput = ProgrammaticToolCallingToolOutput | WebSearchToolOutput | ImageSearchToolOutput | FetchUrlToolOutput | PeopleSearchToolOutput | FunctionToolOutput | FinanceSearchToolOutput | SandboxToolOutput | McpToolOutput | ConnectorToolOutput | BrowserToolOutput;
export type ToolCallInput = {
    function?: ToolCallFunctionInput | null;
    id?: string | null;
    type?: "function" | null;
};
export type ToolCallOutput = {
    function?: ToolCallFunctionOutput | null;
    id?: string | null;
    type?: "function" | null;
};
export type ToolCallDetailsInput = {
    cost_usd?: number;
    duration_ms?: number;
    invocation?: number;
    token_usage?: ToolCallTokenUsageInput[];
};
export type ToolCallDetailsOutput = {
    cost_usd?: number;
    duration_ms?: number;
    invocation?: number;
    token_usage?: ToolCallTokenUsageOutput[];
};
export type ToolCallFunctionInput = {
    arguments?: string | null;
    name?: string | null;
};
export type ToolCallFunctionOutput = {
    arguments?: string | null;
    name?: string | null;
};
export type ToolCallTokenUsageInput = {
    input_tokens: number;
    input_tokens_details: InputTokensDetailsInput;
    model?: string;
    output_tokens: number;
    output_tokens_details: OutputTokensDetailsInput;
};
export type ToolCallTokenUsageOutput = {
    input_tokens: number;
    input_tokens_details: InputTokensDetailsOutput;
    model?: string;
    output_tokens: number;
    output_tokens_details: OutputTokensDetailsOutput;
};
export type ToolChoiceInput = ("none" | "auto" | "required") | ({} & Record<string, unknown>);
export type ToolChoiceOutput = ("none" | "auto" | "required") | ({} & Record<string, unknown>);
export type ToolSearchOutputItemInput = {
    arguments?: string;
    call_id: string | null;
    execution: string;
    id: string;
    status: string;
    tools: NamespaceToolInput[];
    type: "tool_search_output";
};
export type ToolSearchOutputItemOutput = {
    arguments?: string;
    call_id: string | null;
    execution: string;
    id: string;
    status: string;
    tools: NamespaceToolOutput[];
    type: "tool_search_output";
};
export type ToolSpecInput = {
    function: FunctionSpecInput;
    type: "function";
};
export type ToolSpecOutput = {
    function: FunctionSpecOutput;
    type: "function";
};
export type ToolUserLocationInput = {
    city?: string;
    country?: string;
    latitude?: number;
    longitude?: number;
    region?: string;
};
export type ToolUserLocationOutput = {
    city?: string;
    country?: string;
    latitude?: number;
    longitude?: number;
    region?: string;
};
export type UnknownOutputItemInput = {
    item_name: string;
    payload: {} & Record<string, unknown>;
    type: "unknown";
};
export type UnknownOutputItemOutput = {
    item_name: string;
    payload: {} & Record<string, unknown>;
    type: "unknown";
};
export type UpdateMonitorRequestInput = {
    goal?: string | null;
    metadata?: ({} & Record<string, string>) | null;
    name?: string;
    schedule?: MonitorScheduleRequestInput;
    targets?: MonitorTargetsInput;
    webhook?: (Record<string, unknown> & (MonitorWebhookRequestInput)) | null;
};
export type UpdateMonitorRequestOutput = {
    goal?: string | null;
    metadata?: ({} & Record<string, string>) | null;
    name?: string;
    schedule?: MonitorScheduleRequestOutput;
    targets?: MonitorTargetsOutput;
    webhook?: (Record<string, unknown> & (MonitorWebhookRequestOutput)) | null;
};
export type URLInput = {
    url: string;
};
export type URLOutput = {
    url: string;
};
export type UrlContentInput = {
    snippet: string;
    title: string;
    url: string;
};
export type UrlContentOutput = {
    snippet: string;
    title: string;
    url: string;
};
export type UsageInfoInput = {
    citation_tokens?: number | null;
    completion_tokens: number;
    cost: CostInput;
    num_search_queries?: number | null;
    prompt_tokens: number;
    reasoning_tokens?: number | null;
    search_context_size?: string | null;
    total_tokens: number;
};
export type UsageInfoOutput = {
    citation_tokens?: number | null;
    completion_tokens: number;
    cost: CostOutput;
    num_search_queries?: number | null;
    prompt_tokens: number;
    reasoning_tokens?: number | null;
    search_context_size?: string | null;
    total_tokens: number;
};
export type UserLocationInput = {
    city?: string | null;
    country?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    region?: string | null;
};
export type UserLocationOutput = {
    city?: string | null;
    country?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    region?: string | null;
};
export type ValidationErrorInput = {
    loc: (string | number)[];
    msg: string;
    type: string;
};
export type ValidationErrorOutput = {
    loc: (string | number)[];
    msg: string;
    type: string;
};
export type VideoURLInput = {
    frame_interval?: string | number;
    url: string;
};
export type VideoURLOutput = {
    frame_interval?: string | number;
    url: string;
};
export type WebSearchFiltersInput = SearchDomainFilterInput & DateFiltersInput & {
    snapshot_as_of?: Date;
};
export type WebSearchFiltersOutput = SearchDomainFilterOutput & DateFiltersOutput & {
    snapshot_as_of?: string;
};
export type WebSearchOptionsInput = {
    image_results_enhanced_relevance?: boolean;
    search_context_size?: "low" | "medium" | "high";
    search_type?: ("fast" | "pro" | "auto") | null;
    user_location?: UserLocationInput | null;
};
export type WebSearchOptionsOutput = {
    image_results_enhanced_relevance?: boolean;
    search_context_size?: "low" | "medium" | "high";
    search_type?: ("fast" | "pro" | "auto") | null;
    user_location?: UserLocationOutput | null;
};
export type WebSearchStepDetailsInput = {
    search_keywords: string[];
    search_results: ApiPublicSearchResultInput[];
};
export type WebSearchStepDetailsOutput = {
    search_keywords: string[];
    search_results: ApiPublicSearchResultOutput[];
};
export type WebSearchToolInput = {
    allowed_callers?: AllowedToolCallersInput;
    filters?: WebSearchFiltersInput;
    max_results?: number;
    max_tokens?: number;
    max_tokens_per_page?: number;
    search_context_size?: "low" | "medium" | "high";
    search_type?: "web" | "fast";
    type: "web_search";
    user_location?: ToolUserLocationInput;
};
export type WebSearchToolOutput = {
    allowed_callers?: AllowedToolCallersOutput;
    filters?: WebSearchFiltersOutput;
    max_results?: number;
    max_tokens?: number;
    max_tokens_per_page?: number;
    search_context_size?: "low" | "medium" | "high";
    search_type?: "web" | "fast";
    type: "web_search";
    user_location?: ToolUserLocationOutput;
};
export class AsyncChatCompletionsResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    create(body: AsyncApiChatCompletionsRequestInput, options?: RequestOptions): APIPromise<AsyncApiChatCompletionsResponseOutput> {
        return this._client.post<AsyncApiChatCompletionsResponseOutput>("/async/chat/completions", {
            ...options,
            body: body
        });
    }
    get(apiRequest: string, params?: {
        local_mode?: boolean;
        "x-client-env"?: string;
        "x-client-name"?: string;
        "x-created-at-epoch-seconds"?: string;
        "x-request-time"?: string;
        "x-usage-tier"?: string;
        "x-user-id"?: string;
    }, options?: RequestOptions): APIPromise<AsyncApiChatCompletionsResponseOutput> {
        return this._client.get<AsyncApiChatCompletionsResponseOutput>(`/async/chat/completions/${pathSegment(apiRequest)}`, {
            ...options,
            query: {
                local_mode: params?.local_mode,
                ...options?.query
            },
            headers: {
                "x-client-env": params?.["x-client-env"],
                "x-client-name": params?.["x-client-name"],
                "x-created-at-epoch-seconds": params?.["x-created-at-epoch-seconds"],
                "x-request-time": params?.["x-request-time"],
                "x-usage-tier": params?.["x-usage-tier"],
                "x-user-id": params?.["x-user-id"],
                ...normalizeHeaders(options?.headers)
            }
        });
    }
    list(options?: RequestOptions): APIPromise<ListAsyncApiChatCompletionsResponseOutput> {
        return this._client.get<ListAsyncApiChatCompletionsResponseOutput>("/async/chat/completions", {
            ...options
        });
    }
}
export class AsyncChatResource {
    readonly completions: AsyncChatCompletionsResource;
    constructor(client: SdkTransport) {
        this.completions = new AsyncChatCompletionsResource(client);
    }
}
export class BrowserSessionsResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    create(body?: CreateBrowserSessionRequestInput, options?: RequestOptions): APIPromise<BrowserSessionResponseOutput> {
        return this._client.post<BrowserSessionResponseOutput>("/v1/browser/sessions", {
            ...options,
            body: body
        });
    }
    delete(sessionID: string, options?: RequestOptions): APIPromise<void> {
        return this._client.delete<void>(`/v1/browser/sessions/${pathSegment(sessionID)}`, {
            ...options,
            headers: {
                "Accept": "*/*",
                ...normalizeHeaders(options?.headers)
            }
        });
    }
}
export class ChatCompletionsResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    create(body: Omit<ApiChatCompletionsRequestInput, "stream"> & {
        stream?: false;
    }, options?: RequestOptions): APIPromise<CompletionResponseOutput>;
    create(body: Omit<ApiChatCompletionsRequestInput, "stream"> & {
        stream: true;
    }, options?: RequestOptions): APIPromise<Stream<CompletionResponseOutput>>;
    create(body: ApiChatCompletionsRequestInput, options?: RequestOptions): APIPromise<CompletionResponseOutput | Stream<CompletionResponseOutput>>;
    create(body: ApiChatCompletionsRequestInput, options?: RequestOptions): APIPromise<CompletionResponseOutput | Stream<CompletionResponseOutput>> {
        return this._client.post<CompletionResponseOutput | Stream<CompletionResponseOutput>>("/chat/completions", {
            ...options,
            body: body,
            stream: body?.stream === true
        });
    }
}
export class MonitorsRunsResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    list(monitorID: string, params?: {
        after?: string;
        limit?: number;
    }, options?: RequestOptions): APIPromise<MonitorRunListOutput> {
        return this._client.get<MonitorRunListOutput>(`/v1/monitors/${pathSegment(monitorID)}/runs`, {
            ...options,
            query: {
                after: params?.after,
                limit: params?.limit,
                ...options?.query
            }
        });
    }
    retrieve(runID: string, params: {
        monitor_id: string;
    }, options?: RequestOptions): APIPromise<MonitorRunOutput> {
        return this._client.get<MonitorRunOutput>(`/v1/monitors/${pathSegment(params.monitor_id)}/runs/${pathSegment(runID)}`, {
            ...options
        });
    }
}
export class MonitorsWebhookResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    test(monitorID: string, options?: RequestOptions): APIPromise<MonitorWebhookTestOutput> {
        return this._client.post<MonitorWebhookTestOutput>(`/v1/monitors/${pathSegment(monitorID)}/webhook/test`, {
            ...options
        });
    }
}
export class ResponsesFilesResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    content(fileID: string, params: {
        response_id: string;
    }, options?: RequestOptions): APIPromise<Response> {
        return this._client.get<Response>(`/v1/responses/${pathSegment(params.response_id)}/files/${pathSegment(fileID)}/content`, {
            ...options,
            headers: {
                "Accept": "application/octet-stream",
                ...normalizeHeaders(options?.headers)
            },
            __binaryResponse: true
        });
    }
    list(responseID: string, options?: RequestOptions): APIPromise<ResponseFileListOutput> {
        return this._client.get<ResponseFileListOutput>(`/v1/responses/${pathSegment(responseID)}/files`, {
            ...options
        });
    }
}
export class SkillsRevisionsResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    list(skillID: string, params?: {
        limit?: number;
        page_token?: string;
    }, options?: RequestOptions): APIPromise<SkillRevisionListOutput> {
        return this._client.get<SkillRevisionListOutput>(`/v1/skills/${pathSegment(skillID)}/revisions`, {
            ...options,
            query: {
                limit: params?.limit,
                page_token: params?.page_token,
                ...options?.query
            }
        });
    }
}
export class AsyncResource {
    readonly chat: AsyncChatResource;
    constructor(client: SdkTransport) {
        this.chat = new AsyncChatResource(client);
    }
}
export class BatchesResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    cancel(batchID: string, options?: RequestOptions): APIPromise<BatchOutput> {
        return this._client.post<BatchOutput>(`/v1/batches/${pathSegment(batchID)}/cancel`, {
            ...options
        });
    }
    create(body: BatchCreateRequestInput, params?: {
        "Idempotency-Key"?: string;
    }, options?: RequestOptions): APIPromise<BatchOutput> {
        return this._client.post<BatchOutput>("/v1/batches", {
            ...options,
            body: body,
            headers: {
                "Idempotency-Key": params?.["Idempotency-Key"],
                ...normalizeHeaders(options?.headers)
            }
        });
    }
    list(params?: {
        after?: string;
        limit?: number;
    }, options?: RequestOptions): APIPromise<BatchListOutput> {
        return this._client.get<BatchListOutput>("/v1/batches", {
            ...options,
            query: {
                after: params?.after,
                limit: params?.limit,
                ...options?.query
            }
        });
    }
    retrieve(batchID: string, options?: RequestOptions): APIPromise<BatchOutput> {
        return this._client.get<BatchOutput>(`/v1/batches/${pathSegment(batchID)}`, {
            ...options
        });
    }
}
export class BrowserResource {
    readonly sessions: BrowserSessionsResource;
    constructor(client: SdkTransport) {
        this.sessions = new BrowserSessionsResource(client);
    }
}
export class ChatResource {
    readonly completions: ChatCompletionsResource;
    constructor(client: SdkTransport) {
        this.completions = new ChatCompletionsResource(client);
    }
}
export class ContextResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    create(body: ContextRequestInput, options?: RequestOptions): APIPromise<ContextResponseOutput> {
        return this._client.post<ContextResponseOutput>("/v1/context", {
            ...options,
            body: body
        });
    }
}
export class ContextualizedEmbeddingsResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    create(body: ContextualizedEmbeddingsRequestInput, options?: RequestOptions): APIPromise<ContextualizedEmbeddingsResponseOutput> {
        return this._client.post<ContextualizedEmbeddingsResponseOutput>("/v1/contextualizedembeddings", {
            ...options,
            body: body
        });
    }
}
export class DecisionsResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    create(body: DecisionsRequestInput, options?: RequestOptions): APIPromise<DecisionsResponseOutput> {
        return this._client.post<DecisionsResponseOutput>("/v1/decisions", {
            ...options,
            body: body
        });
    }
}
export class EmbeddingsResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    create(body: EmbeddingsRequestInput, options?: RequestOptions): APIPromise<EmbeddingsResponseOutput> {
        return this._client.post<EmbeddingsResponseOutput>("/v1/embeddings", {
            ...options,
            body: body
        });
    }
}
export class FilesResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    content(fileID: string, options?: RequestOptions): APIPromise<Response> {
        return this._client.get<Response>(`/v1/files/${pathSegment(fileID)}/content`, {
            ...options,
            headers: {
                "Accept": "application/octet-stream",
                ...normalizeHeaders(options?.headers)
            },
            __binaryResponse: true
        });
    }
    create(body: FileUploadInput, options?: RequestOptions): APIPromise<FileObjectOutput> {
        return this._client.post<FileObjectOutput>("/v1/files", {
            ...options,
            body: multipartBody(body, ["file"], ["purpose"])
        });
    }
    delete(fileID: string, options?: RequestOptions): APIPromise<FileDeletedOutput> {
        return this._client.delete<FileDeletedOutput>(`/v1/files/${pathSegment(fileID)}`, {
            ...options
        });
    }
    list(params?: {
        after?: string;
        limit?: number;
        order?: "asc" | "desc";
        purpose?: FilePurposeInput;
    }, options?: RequestOptions): APIPromise<FileObjectListOutput> {
        return this._client.get<FileObjectListOutput>("/v1/files", {
            ...options,
            query: {
                after: params?.after,
                limit: params?.limit,
                order: params?.order,
                purpose: params?.purpose,
                ...options?.query
            }
        });
    }
    retrieve(fileID: string, options?: RequestOptions): APIPromise<FileObjectOutput> {
        return this._client.get<FileObjectOutput>(`/v1/files/${pathSegment(fileID)}`, {
            ...options
        });
    }
}
export class ModelsResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    list(options?: RequestOptions): APIPromise<ModelListOutput> {
        return this._client.get<ModelListOutput>("/v1/models", {
            ...options
        });
    }
}
export class MonitorsResource {
    private readonly _client: SdkTransport;
    readonly runs: MonitorsRunsResource;
    readonly webhook: MonitorsWebhookResource;
    constructor(client: SdkTransport) {
        this._client = client;
        this.runs = new MonitorsRunsResource(client);
        this.webhook = new MonitorsWebhookResource(client);
    }
    create(body: CreateMonitorRequestInput, params?: {
        "Idempotency-Key"?: string;
    }, options?: RequestOptions): APIPromise<MonitorOutput> {
        return this._client.post<MonitorOutput>("/v1/monitors", {
            ...options,
            body: body,
            headers: {
                "Idempotency-Key": params?.["Idempotency-Key"],
                ...normalizeHeaders(options?.headers)
            }
        });
    }
    delete(monitorID: string, options?: RequestOptions): APIPromise<DeleteMonitorResponseOutput> {
        return this._client.delete<DeleteMonitorResponseOutput>(`/v1/monitors/${pathSegment(monitorID)}`, {
            ...options
        });
    }
    list(params?: {
        after?: string;
        limit?: number;
    }, options?: RequestOptions): APIPromise<MonitorListOutput> {
        return this._client.get<MonitorListOutput>("/v1/monitors", {
            ...options,
            query: {
                after: params?.after,
                limit: params?.limit,
                ...options?.query
            }
        });
    }
    pause(monitorID: string, options?: RequestOptions): APIPromise<MonitorOutput> {
        return this._client.post<MonitorOutput>(`/v1/monitors/${pathSegment(monitorID)}/pause`, {
            ...options
        });
    }
    resume(monitorID: string, options?: RequestOptions): APIPromise<MonitorOutput> {
        return this._client.post<MonitorOutput>(`/v1/monitors/${pathSegment(monitorID)}/resume`, {
            ...options
        });
    }
    retrieve(monitorID: string, options?: RequestOptions): APIPromise<MonitorOutput> {
        return this._client.get<MonitorOutput>(`/v1/monitors/${pathSegment(monitorID)}`, {
            ...options
        });
    }
    run(monitorID: string, options?: RequestOptions): APIPromise<MonitorRunOutput> {
        return this._client.post<MonitorRunOutput>(`/v1/monitors/${pathSegment(monitorID)}/run`, {
            ...options
        });
    }
    update(monitorID: string, body: UpdateMonitorRequestInput, options?: RequestOptions): APIPromise<MonitorOutput> {
        return this._client.patch<MonitorOutput>(`/v1/monitors/${pathSegment(monitorID)}`, {
            ...options,
            body: body
        });
    }
}
export class ResponsesResource {
    private readonly _client: SdkTransport;
    readonly files: ResponsesFilesResource;
    constructor(client: SdkTransport) {
        this._client = client;
        this.files = new ResponsesFilesResource(client);
    }
    cancel(responseID: string, options?: RequestOptions): APIPromise<{
        response_id: string;
        status: "cancelling";
    }> {
        return this._client.post<{
            response_id: string;
            status: "cancelling";
        }>(`/v1/responses/${pathSegment(responseID)}/cancel`, {
            ...options
        });
    }
    create(body: Omit<ResponsesRequestInput, "stream"> & {
        stream?: false;
    }, options?: RequestOptions): APIPromise<ResponsesResponseOutput & {
        output_text: string;
    }>;
    create(body: Omit<ResponsesRequestInput, "stream"> & {
        stream: true;
    }, options?: RequestOptions): APIPromise<Stream<ResponseStreamEventOutput>>;
    create(body: ResponsesRequestInput, options?: RequestOptions): APIPromise<(ResponsesResponseOutput & {
        output_text: string;
    }) | Stream<ResponseStreamEventOutput>>;
    create(body: ResponsesRequestInput, options?: RequestOptions): APIPromise<ResponsesResponseOutput | Stream<ResponseStreamEventOutput>> {
        const promise = this._client.post<ResponsesResponseOutput | Stream<ResponseStreamEventOutput>>("/v1/responses", {
            ...options,
            body: body,
            stream: body?.stream === true
        });
        if (body?.stream !== true) {
            return promise._thenUnwrap(response => {
                if ("object" in response && response.object === "response") {
                    addOutputText(response as ResponsesResponseOutput & {
                        output_text: string;
                    });
                }
                return response;
            });
        }
        return promise;
    }
    retrieve(responseID: string, params?: Omit<{
        format?: "default" | "short";
        starting_after?: number;
        stream?: boolean;
    }, "stream"> & {
        stream?: false;
    }, options?: RequestOptions): APIPromise<ResponsesResponseOutput & {
        output_text: string;
    }>;
    retrieve(responseID: string, params: Omit<Required<{
        format?: "default" | "short";
        starting_after?: number;
        stream?: boolean;
    }>, "stream"> & {
        stream: true;
    }, options?: RequestOptions): APIPromise<Stream<ResponseStreamEventOutput>>;
    retrieve(responseID: string, params: Omit<Required<{
        format?: "default" | "short";
        starting_after?: number;
        stream?: boolean;
    }>, "stream"> & {
        stream: boolean;
    }, options?: RequestOptions): APIPromise<(ResponsesResponseOutput & {
        output_text: string;
    }) | Stream<ResponseStreamEventOutput>>;
    retrieve(responseID: string, params?: Omit<RequestOptions, "__binaryResponse" | "body" | "defaultBaseURL" | "method" | "path"> & {
        format?: never;
        starting_after?: never;
    }, options?: RequestOptions): APIPromise<ResponsesResponseOutput & {
        output_text: string;
    }>;
    retrieve(responseID: string, params?: {
        format?: "default" | "short";
        starting_after?: number;
        stream?: boolean;
    }, options?: RequestOptions): APIPromise<(ResponsesResponseOutput & {
        output_text: string;
    }) | Stream<ResponseStreamEventOutput>>;
    retrieve(responseID: string, params?: {
        format?: "default" | "short";
        starting_after?: number;
        stream?: boolean;
    } & RequestOptions, options?: RequestOptions): APIPromise<ResponsesResponseOutput | Stream<ResponseStreamEventOutput>> {
        const streamFlag = ownBoolean(params, "stream");
        const cursor = ownCursor(params, "starting_after");
        const promise = this._client.get<ResponsesResponseOutput | Stream<ResponseStreamEventOutput>>(`/v1/responses/${pathSegment(responseID)}`, {
            ...legacyRequestOptions(params, cursor, streamFlag),
            ...options,
            query: {
                ...legacyQuery(params, ["format", "starting_after", "stream"], cursor),
                ...options?.query,
                starting_after: cursor,
                stream: streamFlag,
                format: ownParameter(params, "format")
            },
            stream: streamFlag === true
        });
        if (streamFlag !== true) {
            return promise._thenUnwrap(response => {
                if ("object" in response && response.object === "response") {
                    addOutputText(response as ResponsesResponseOutput & {
                        output_text: string;
                    });
                }
                return response;
            });
        }
        return promise;
    }
}
export class SearchResource {
    private readonly _client: SdkTransport;
    constructor(client: SdkTransport) {
        this._client = client;
    }
    create(body: ApiSearchRequestInput, options?: RequestOptions): APIPromise<ApiSearchResponseOutput> {
        return this._client.post<ApiSearchResponseOutput>("/search", {
            ...options,
            body: body
        });
    }
}
export class SkillsResource {
    private readonly _client: SdkTransport;
    readonly revisions: SkillsRevisionsResource;
    constructor(client: SdkTransport) {
        this._client = client;
        this.revisions = new SkillsRevisionsResource(client);
    }
    create(body: SkillBundleInput, options?: RequestOptions): APIPromise<ManagedSkillOutput> {
        return this._client.post<ManagedSkillOutput>("/v1/skills", {
            ...options,
            body: multipartBody(body, ["file"])
        });
    }
    delete(skillID: string, params: {
        expected_revision: string;
    }, options?: RequestOptions): APIPromise<void> {
        return this._client.delete<void>(`/v1/skills/${pathSegment(skillID)}`, {
            ...options,
            query: {
                expected_revision: params.expected_revision,
                ...options?.query
            },
            headers: {
                "Accept": "*/*",
                ...normalizeHeaders(options?.headers)
            }
        });
    }
    download(skillID: string, params?: {
        revision?: string;
    }, options?: RequestOptions): APIPromise<SkillDownloadOutput> {
        return this._client.get<SkillDownloadOutput>(`/v1/skills/${pathSegment(skillID)}/download`, {
            ...options,
            query: {
                revision: params?.revision,
                ...options?.query
            }
        });
    }
    list(params?: {
        limit?: number;
        page_token?: string;
    }, options?: RequestOptions): APIPromise<SkillListOutput> {
        return this._client.get<SkillListOutput>("/v1/skills", {
            ...options,
            query: {
                limit: params?.limit,
                page_token: params?.page_token,
                ...options?.query
            }
        });
    }
    retrieve(skillID: string, params?: {
        revision?: string;
    }, options?: RequestOptions): APIPromise<ManagedSkillOutput> {
        return this._client.get<ManagedSkillOutput>(`/v1/skills/${pathSegment(skillID)}`, {
            ...options,
            query: {
                revision: params?.revision,
                ...options?.query
            }
        });
    }
    update(skillID: string, body: SkillBundleInput, params: {
        expected_revision: string;
    }, options?: RequestOptions): APIPromise<ManagedSkillOutput> {
        return this._client.put<ManagedSkillOutput>(`/v1/skills/${pathSegment(skillID)}`, {
            ...options,
            body: multipartBody(body, ["file"]),
            query: {
                expected_revision: params.expected_revision,
                ...options?.query
            }
        });
    }
}
export class PerplexitySdk {
    readonly async: AsyncResource;
    readonly batches: BatchesResource;
    readonly browser: BrowserResource;
    readonly chat: ChatResource;
    readonly context: ContextResource;
    readonly contextualizedEmbeddings: ContextualizedEmbeddingsResource;
    readonly decisions: DecisionsResource;
    readonly embeddings: EmbeddingsResource;
    readonly files: FilesResource;
    readonly models: ModelsResource;
    readonly monitors: MonitorsResource;
    readonly responses: ResponsesResource;
    readonly search: SearchResource;
    readonly skills: SkillsResource;
    constructor(client: SdkTransport) {
        this.async = new AsyncResource(client);
        this.batches = new BatchesResource(client);
        this.browser = new BrowserResource(client);
        this.chat = new ChatResource(client);
        this.context = new ContextResource(client);
        this.contextualizedEmbeddings = new ContextualizedEmbeddingsResource(client);
        this.decisions = new DecisionsResource(client);
        this.embeddings = new EmbeddingsResource(client);
        this.files = new FilesResource(client);
        this.models = new ModelsResource(client);
        this.monitors = new MonitorsResource(client);
        this.responses = new ResponsesResource(client);
        this.search = new SearchResource(client);
        this.skills = new SkillsResource(client);
    }
}
export class Async extends AsyncResource {
}
export class Batches extends BatchesResource {
}
export class Browser extends BrowserResource {
}
export class Chat extends ChatResource {
}
export class Context extends ContextResource {
}
export class ContextualizedEmbeddings extends ContextualizedEmbeddingsResource {
}
export class Decisions extends DecisionsResource {
}
export class Embeddings extends EmbeddingsResource {
}
export class Files extends FilesResource {
}
export class Models extends ModelsResource {
}
export class Monitors extends MonitorsResource {
}
export class Responses extends ResponsesResource {
}
export class Search extends SearchResource {
}
export class Skills extends SkillsResource {
}
export type Annotation = AnnotationOutput;
export type APIPublicSearchResult = ApiPublicSearchResultOutput;
export type Batch = BatchOutput;
export type BatchCreateParams = BatchCreateRequestInput;
export type BatchListResponse = BatchListOutput;
export type BrowserSessionResponse = BrowserSessionResponseOutput;
export type ChatMessageInput = ChatMessageInputInput;
export type ChatMessageOutput = ChatMessageOutputOutput;
export type Choice = ChoiceOutput;
export type ContentPart = ContentPartOutput;
export type ContextCreateParams = ContextRequestInput;
export type ContextCreateResponse = Awaited<ReturnType<ContextResource["create"]>>;
export type ContextDocument = ContextDocumentOutput;
export type ContextMetadata = ContextMetadataOutput;
export type ContextStatus = ContextStatusOutput;
export type ContextualizedEmbeddingCreateParams = ContextualizedEmbeddingsRequestInput;
export type ContextualizedEmbeddingCreateResponse = ContextualizedEmbeddingsResponseOutput;
export type ContextualizedEmbeddingObject = ContextualizedEmbeddingObjectOutput;
export type DecisionAnswer = DecisionAnswerOutput;
export type DecisionCreateParams = DecisionsRequestInput;
export type DecisionCreateResponse = Awaited<ReturnType<DecisionsResource["create"]>>;
export type DecisionQuestion = DecisionQuestionInput;
export type EmbeddingCreateParams = EmbeddingsRequestInput;
export type EmbeddingCreateResponse = EmbeddingsResponseOutput;
export type EmbeddingObject = EmbeddingObjectOutput;
export type EmbeddingsUsage = EmbeddingsUsageOutput;
export type ErrorInfo = ErrorInfoOutput;
export type FileCreateParams = FileUploadInput;
export type FileDeleted = FileDeletedOutput;
export type FileListResponse = FileObjectListOutput;
export type FileObject = FileObjectOutput;
export type FunctionCallOutputItem = FunctionCallOutputItemOutput;
export type FunctionTool = FunctionToolInput;
export type ImageResult = ImageResultOutput;
export type ImageSearchResultsOutputItem = ImageSearchResultsOutputItemOutput;
export type ImageSearchTool = ImageSearchToolInput;
export type InputItem = InputItemInput;
export type JsonSchemaFormat = JSONSchemaFormatInput;
export type ManagedSkill = ManagedSkillOutput;
export type Model = ModelOutput;
export type ModelListResponse = Awaited<ReturnType<ModelsResource["list"]>>;
export type Monitor = MonitorOutput;
export type MonitorChangesDetectedEvent = MonitorChangesDetectedEventOutput;
export type MonitorCreatedEvent = MonitorCreatedEventOutput;
export type MonitorCreateParams = CreateMonitorRequestInput;
export type MonitorDeleteResponse = DeleteMonitorResponseOutput;
export type MonitorEvent = MonitorEventOutput;
export type MonitorListResponse = MonitorListOutput;
export type MonitorPausedEvent = MonitorPausedEventOutput;
export type MonitorRun = MonitorRunOutput;
export type MonitorRunCompletedEvent = MonitorRunCompletedEventOutput;
export type MonitorRunListResponse = MonitorRunListOutput;
export type MonitorUpdateParams = UpdateMonitorRequestInput;
export type MonitorWebhookTestEvent = MonitorWebhookTestEventOutput;
export type MonitorWebhookTestResponse = MonitorWebhookTestOutput;
export type OutputItem = OutputItemOutput;
export type ProgrammaticToolCallingTool = ProgrammaticToolCallingToolInput;
export type ProgramOutputItem = ProgramOutputItemOutput;
export type ProgramResultOutputItem = ProgramResultOutputItemOutput;
export type ResponseCancelResponse = Awaited<ReturnType<ResponsesResource["cancel"]>>;
export type ResponseCreateParams = ResponsesRequestInput;
export type ResponseCreateResponse = ResponsesResponseOutput & {
    output_text: string;
};
export type ResponseFile = ResponseFileOutput;
export type ResponseFileList = ResponseFileListOutput;
export type ResponseFormat = ResponseFormatInput;
export type ResponseRetrieveResponse = ResponsesResponseOutput & {
    output_text: string;
};
export type ResponsesCreateParams = ResponsesRequestInput;
export type ResponseStreamChunk = ResponseStreamEventOutput;
export type ResponsesUsage = ResponsesUsageOutput;
export type SearchCreateParams = ApiSearchRequestInput;
export type SearchCreateResponse = ApiSearchResponseOutput;
export type SearchResult = SearchResultOutput;
export type SkillDownloadResponse = SkillDownloadOutput;
export type SkillListResponse = SkillListOutput;
export type SkillRevision = SkillRevisionOutput;
export type SkillRevisionListResponse = SkillRevisionListOutput;
export type SkillUploadParams = SkillBundleInput;
export type StreamChunk = CompletionResponseOutput;
export type UsageInfo = UsageInfoOutput;
export type UserLocation = UserLocationInput;
export type WebSearchOptions = WebSearchOptionsInput;
export namespace Async {
    export class Chat extends AsyncChatResource {
    }
    export namespace Chat {
        export class Completions extends AsyncChatCompletionsResource {
        }
        export type CompletionCreateParams = AsyncApiChatCompletionsRequestInput;
        export type CompletionCreateResponse = AsyncApiChatCompletionsResponseOutput;
        export type CompletionGetParams = NonNullable<Parameters<AsyncChatCompletionsResource["get"]>[1]>;
        export type CompletionGetResponse = AsyncApiChatCompletionsResponseOutput;
        export type CompletionListResponse = ListAsyncApiChatCompletionsResponseOutput;
        export namespace Completions {
            export type CompletionCreateParams = AsyncApiChatCompletionsRequestInput;
            export type CompletionCreateResponse = AsyncApiChatCompletionsResponseOutput;
            export type CompletionGetParams = NonNullable<Parameters<AsyncChatCompletionsResource["get"]>[1]>;
            export type CompletionGetResponse = AsyncApiChatCompletionsResponseOutput;
            export type CompletionListResponse = ListAsyncApiChatCompletionsResponseOutput;
        }
    }
}
export namespace Batches {
    export type Batch = BatchOutput;
    export type BatchCreateParams = BatchCreateRequestInput;
    export type BatchListResponse = BatchListOutput;
}
export namespace Browser {
    export class Sessions extends BrowserSessionsResource {
    }
    export type SessionCreateParams = CreateBrowserSessionRequestInput;
    export namespace Sessions {
        export type SessionCreateParams = CreateBrowserSessionRequestInput;
    }
}
export namespace Chat {
    export class Completions extends ChatCompletionsResource {
    }
    export type CompletionCreateParams = ApiChatCompletionsRequestInput;
    export type CompletionCreateParamsNonStreaming = Omit<ApiChatCompletionsRequestInput, "stream"> & {
        stream?: false | null;
    };
    export type CompletionCreateParamsStreaming = Omit<ApiChatCompletionsRequestInput, "stream"> & {
        stream: true;
    };
    export type StreamChunk = CompletionResponseOutput;
    export namespace Completions {
        export type CompletionCreateParams = ApiChatCompletionsRequestInput;
        export type CompletionCreateParamsNonStreaming = Omit<ApiChatCompletionsRequestInput, "stream"> & {
            stream?: false | null;
        };
        export type CompletionCreateParamsStreaming = Omit<ApiChatCompletionsRequestInput, "stream"> & {
            stream: true;
        };
    }
}
export namespace Context {
    export type ContextCreateParams = ContextRequestInput;
    export type ContextCreateResponse = Awaited<ReturnType<ContextResource["create"]>>;
    export type ContextDocument = ContextDocumentOutput;
    export type ContextMetadata = ContextMetadataOutput;
    export type ContextStatus = ContextStatusOutput;
}
export namespace ContextualizedEmbeddings {
    export type ContextualizedEmbeddingCreateParams = ContextualizedEmbeddingsRequestInput;
    export type ContextualizedEmbeddingCreateResponse = ContextualizedEmbeddingsResponseOutput;
}
export namespace Decisions {
    export type DecisionAnswer = DecisionAnswerOutput;
    export type DecisionCreateParams = DecisionsRequestInput;
    export type DecisionCreateResponse = Awaited<ReturnType<DecisionsResource["create"]>>;
    export type DecisionQuestion = DecisionQuestionInput;
}
export namespace Embeddings {
    export type EmbeddingCreateParams = EmbeddingsRequestInput;
    export type EmbeddingCreateResponse = EmbeddingsResponseOutput;
}
export namespace Files {
    export type FileCreateParams = FileUploadInput;
    export type FileDeleted = FileDeletedOutput;
    export type FileListResponse = FileObjectListOutput;
    export type FileObject = FileObjectOutput;
}
export namespace Models {
    export type Model = ModelOutput;
    export type ModelListResponse = Awaited<ReturnType<ModelsResource["list"]>>;
}
export namespace Monitors {
    export class Runs extends MonitorsRunsResource {
    }
    export class Webhook extends MonitorsWebhookResource {
    }
    export type Monitor = MonitorOutput;
    export type MonitorChangesDetectedEvent = MonitorChangesDetectedEventOutput;
    export type MonitorCreatedEvent = MonitorCreatedEventOutput;
    export type MonitorCreateParams = CreateMonitorRequestInput;
    export type MonitorDeleteResponse = DeleteMonitorResponseOutput;
    export type MonitorEvent = MonitorEventOutput;
    export type MonitorListResponse = MonitorListOutput;
    export type MonitorPausedEvent = MonitorPausedEventOutput;
    export type MonitorRun = MonitorRunOutput;
    export type MonitorRunCompletedEvent = MonitorRunCompletedEventOutput;
    export type MonitorRunListResponse = MonitorRunListOutput;
    export type MonitorUpdateParams = UpdateMonitorRequestInput;
    export type MonitorWebhookTestEvent = MonitorWebhookTestEventOutput;
    export type MonitorWebhookTestResponse = MonitorWebhookTestOutput;
    export namespace Runs {
        export type MonitorRun = MonitorRunOutput;
        export type MonitorRunListResponse = MonitorRunListOutput;
    }
    export namespace Webhook {
        export type MonitorWebhookTestResponse = MonitorWebhookTestOutput;
    }
}
export namespace Responses {
    export class Files extends ResponsesFilesResource {
    }
    export type Annotation = AnnotationOutput;
    export type ContentPart = ContentPartOutput;
    export type ErrorInfo = ErrorInfoOutput;
    export type FileContentParams = NonNullable<Parameters<ResponsesFilesResource["content"]>[1]>;
    export type FunctionCallOutputItem = FunctionCallOutputItemOutput;
    export type FunctionTool = FunctionToolInput;
    export type ImageResult = ImageResultOutput;
    export type ImageSearchResultsOutputItem = ImageSearchResultsOutputItemOutput;
    export type ImageSearchTool = ImageSearchToolInput;
    export type InputItem = InputItemInput;
    export type OutputItem = OutputItemOutput;
    export type ProgrammaticToolCallingTool = ProgrammaticToolCallingToolInput;
    export type ProgramOutputItem = ProgramOutputItemOutput;
    export type ProgramResultOutputItem = ProgramResultOutputItemOutput;
    export type ResponseCancelResponse = Awaited<ReturnType<ResponsesResource["cancel"]>>;
    export type ResponseCreateParams = ResponsesRequestInput;
    export type ResponseCreateParamsNonStreaming = Omit<ResponsesRequestInput, "stream"> & {
        stream?: false;
    };
    export type ResponseCreateParamsStreaming = Omit<ResponsesRequestInput, "stream"> & {
        stream: true;
    };
    export type ResponseCreateResponse = ResponsesResponseOutput & {
        output_text: string;
    };
    export type ResponseFile = ResponseFileOutput;
    export type ResponseFileList = ResponseFileListOutput;
    export type ResponseRetrieveResponse = ResponsesResponseOutput & {
        output_text: string;
    };
    export type ResponsesCreateParams = ResponsesRequestInput;
    export type ResponseStreamChunk = ResponseStreamEventOutput;
    export type ResponsesUsage = ResponsesUsageOutput;
    export namespace Files {
        export type FileContentParams = NonNullable<Parameters<ResponsesFilesResource["content"]>[1]>;
    }
}
export namespace Search {
    export type SearchCreateParams = ApiSearchRequestInput;
    export type SearchCreateResponse = ApiSearchResponseOutput;
}
export namespace Skills {
    export class Revisions extends SkillsRevisionsResource {
    }
    export type ManagedSkill = ManagedSkillOutput;
    export type SkillDownloadResponse = SkillDownloadOutput;
    export type SkillListResponse = SkillListOutput;
    export type SkillRevision = SkillRevisionOutput;
    export type SkillRevisionListResponse = SkillRevisionListOutput;
    export type SkillUploadParams = SkillBundleInput;
    export namespace Revisions {
        export type SkillRevision = SkillRevisionOutput;
        export type SkillRevisionListResponse = SkillRevisionListOutput;
    }
}
