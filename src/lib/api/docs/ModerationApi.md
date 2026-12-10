# ModerationApi

All URIs are relative to *https://localhost:7034*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**moderationAdminAlertsAlertIdReadPost**](ModerationApi.md#moderationadminalertsalertidreadpost) | **POST** /moderation/admin-alerts/{alertId}/read |  |
| [**moderationAdminAlertsGet**](ModerationApi.md#moderationadminalertsget) | **GET** /moderation/admin-alerts |  |
| [**moderationAlertsAlertIdReadPost**](ModerationApi.md#moderationalertsalertidreadpost) | **POST** /moderation/alerts/{alertId}/read |  |
| [**moderationAlertsGet**](ModerationApi.md#moderationalertsget) | **GET** /moderation/alerts |  |
| [**moderationBannedWordsGet**](ModerationApi.md#moderationbannedwordsget) | **GET** /moderation/banned-words |  |
| [**moderationBannedWordsPost**](ModerationApi.md#moderationbannedwordspost) | **POST** /moderation/banned-words |  |
| [**moderationBannedWordsWordIdDelete**](ModerationApi.md#moderationbannedwordswordiddelete) | **DELETE** /moderation/banned-words/{wordId} |  |
| [**moderationReportsGet**](ModerationApi.md#moderationreportsget) | **GET** /moderation/reports |  |
| [**moderationReportsReportIdClaimPost**](ModerationApi.md#moderationreportsreportidclaimpost) | **POST** /moderation/reports/{reportId}/claim |  |
| [**moderationReportsReportIdEscalatePost**](ModerationApi.md#moderationreportsreportidescalatepost) | **POST** /moderation/reports/{reportId}/escalate |  |
| [**moderationReportsReportIdGet**](ModerationApi.md#moderationreportsreportidget) | **GET** /moderation/reports/{reportId} |  |
| [**moderationReportsReportIdResolvePost**](ModerationApi.md#moderationreportsreportidresolvepost) | **POST** /moderation/reports/{reportId}/resolve |  |



## moderationAdminAlertsAlertIdReadPost

> ModelApiResponse moderationAdminAlertsAlertIdReadPost(alertId)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationAdminAlertsAlertIdReadPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // number
    alertId: 789,
  } satisfies ModerationAdminAlertsAlertIdReadPostRequest;

  try {
    const data = await api.moderationAdminAlertsAlertIdReadPost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **alertId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**ModelApiResponse**](ModelApiResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationAdminAlertsGet

> ApiResponseOfIReadOnlyListOfAdminModerationAlertDto moderationAdminAlertsGet(unreadOnly)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationAdminAlertsGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // boolean (optional)
    unreadOnly: true,
  } satisfies ModerationAdminAlertsGetRequest;

  try {
    const data = await api.moderationAdminAlertsGet(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **unreadOnly** | `boolean` |  | [Optional] [Defaults to `false`] |

### Return type

[**ApiResponseOfIReadOnlyListOfAdminModerationAlertDto**](ApiResponseOfIReadOnlyListOfAdminModerationAlertDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationAlertsAlertIdReadPost

> ModelApiResponse moderationAlertsAlertIdReadPost(alertId)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationAlertsAlertIdReadPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // number
    alertId: 789,
  } satisfies ModerationAlertsAlertIdReadPostRequest;

  try {
    const data = await api.moderationAlertsAlertIdReadPost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **alertId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**ModelApiResponse**](ModelApiResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationAlertsGet

> ApiResponseOfIReadOnlyListOfModeratorAlertDto moderationAlertsGet(unreadOnly)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationAlertsGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // boolean (optional)
    unreadOnly: true,
  } satisfies ModerationAlertsGetRequest;

  try {
    const data = await api.moderationAlertsGet(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **unreadOnly** | `boolean` |  | [Optional] [Defaults to `false`] |

### Return type

[**ApiResponseOfIReadOnlyListOfModeratorAlertDto**](ApiResponseOfIReadOnlyListOfModeratorAlertDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationBannedWordsGet

> ApiResponseOfIReadOnlyListOfBannedWordDto moderationBannedWordsGet()



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationBannedWordsGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  try {
    const data = await api.moderationBannedWordsGet();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**ApiResponseOfIReadOnlyListOfBannedWordDto**](ApiResponseOfIReadOnlyListOfBannedWordDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationBannedWordsPost

> ApiResponseOfBannedWordDto moderationBannedWordsPost(addBannedWordRequest)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationBannedWordsPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // AddBannedWordRequest
    addBannedWordRequest: ...,
  } satisfies ModerationBannedWordsPostRequest;

  try {
    const data = await api.moderationBannedWordsPost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **addBannedWordRequest** | [AddBannedWordRequest](AddBannedWordRequest.md) |  | |

### Return type

[**ApiResponseOfBannedWordDto**](ApiResponseOfBannedWordDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`, `text/json`, `application/*+json`
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationBannedWordsWordIdDelete

> ModelApiResponse moderationBannedWordsWordIdDelete(wordId)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationBannedWordsWordIdDeleteRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // number
    wordId: 56,
  } satisfies ModerationBannedWordsWordIdDeleteRequest;

  try {
    const data = await api.moderationBannedWordsWordIdDelete(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **wordId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**ModelApiResponse**](ModelApiResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationReportsGet

> ApiResponseOfIReadOnlyListOfReportDto moderationReportsGet()



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationReportsGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  try {
    const data = await api.moderationReportsGet();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**ApiResponseOfIReadOnlyListOfReportDto**](ApiResponseOfIReadOnlyListOfReportDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationReportsReportIdClaimPost

> ApiResponseOfReportDto moderationReportsReportIdClaimPost(reportId)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationReportsReportIdClaimPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // number
    reportId: 789,
  } satisfies ModerationReportsReportIdClaimPostRequest;

  try {
    const data = await api.moderationReportsReportIdClaimPost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **reportId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**ApiResponseOfReportDto**](ApiResponseOfReportDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationReportsReportIdEscalatePost

> ApiResponseOfReportDto moderationReportsReportIdEscalatePost(reportId, escalateReportRequest)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationReportsReportIdEscalatePostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // number
    reportId: 789,
    // EscalateReportRequest
    escalateReportRequest: ...,
  } satisfies ModerationReportsReportIdEscalatePostRequest;

  try {
    const data = await api.moderationReportsReportIdEscalatePost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **reportId** | `number` |  | [Defaults to `undefined`] |
| **escalateReportRequest** | [EscalateReportRequest](EscalateReportRequest.md) |  | |

### Return type

[**ApiResponseOfReportDto**](ApiResponseOfReportDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`, `text/json`, `application/*+json`
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationReportsReportIdGet

> ApiResponseOfReportDto moderationReportsReportIdGet(reportId)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationReportsReportIdGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // number
    reportId: 789,
  } satisfies ModerationReportsReportIdGetRequest;

  try {
    const data = await api.moderationReportsReportIdGet(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **reportId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**ApiResponseOfReportDto**](ApiResponseOfReportDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## moderationReportsReportIdResolvePost

> ApiResponseOfReportDto moderationReportsReportIdResolvePost(reportId, resolveReportRequest)



### Example

```ts
import {
  Configuration,
  ModerationApi,
} from '';
import type { ModerationReportsReportIdResolvePostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ModerationApi();

  const body = {
    // number
    reportId: 789,
    // ResolveReportRequest
    resolveReportRequest: ...,
  } satisfies ModerationReportsReportIdResolvePostRequest;

  try {
    const data = await api.moderationReportsReportIdResolvePost(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **reportId** | `number` |  | [Defaults to `undefined`] |
| **resolveReportRequest** | [ResolveReportRequest](ResolveReportRequest.md) |  | |

### Return type

[**ApiResponseOfReportDto**](ApiResponseOfReportDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`, `text/json`, `application/*+json`
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

