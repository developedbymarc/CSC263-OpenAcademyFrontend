# ReportsApi

All URIs are relative to *https://localhost:7034*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**reportsPost**](ReportsApi.md#reportspost) | **POST** /reports |  |



## reportsPost

> ApiResponseOfReportDto reportsPost(createReportRequest)



### Example

```ts
import {
  Configuration,
  ReportsApi,
} from '';
import type { ReportsPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ReportsApi();

  const body = {
    // CreateReportRequest
    createReportRequest: ...,
  } satisfies ReportsPostRequest;

  try {
    const data = await api.reportsPost(body);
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
| **createReportRequest** | [CreateReportRequest](CreateReportRequest.md) |  | |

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

