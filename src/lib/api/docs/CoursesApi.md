# CoursesApi

All URIs are relative to *https://localhost:7034*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**coursesCourseIdDelete**](CoursesApi.md#coursescourseiddelete) | **DELETE** /Courses/{courseId} |  |
| [**coursesCourseIdEnrollmentsPost**](CoursesApi.md#coursescourseidenrollmentspost) | **POST** /Courses/{courseId}/enrollments |  |
| [**coursesCourseIdPublishPost**](CoursesApi.md#coursescourseidpublishpost) | **POST** /Courses/{courseId}/publish |  |
| [**coursesCourseIdPut**](CoursesApi.md#coursescourseidput) | **PUT** /Courses/{courseId} |  |
| [**coursesCourseIdThumbnailPut**](CoursesApi.md#coursescourseidthumbnailput) | **PUT** /Courses/{courseId}/thumbnail |  |
| [**coursesCourseIdUnpublishPost**](CoursesApi.md#coursescourseidunpublishpost) | **POST** /Courses/{courseId}/unpublish |  |
| [**coursesGet**](CoursesApi.md#coursesget) | **GET** /Courses |  |
| [**coursesPost**](CoursesApi.md#coursespost) | **POST** /Courses |  |



## coursesCourseIdDelete

> ModelApiResponse coursesCourseIdDelete(courseId)



### Example

```ts
import {
  Configuration,
  CoursesApi,
} from '';
import type { CoursesCourseIdDeleteRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CoursesApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdDeleteRequest;

  try {
    const data = await api.coursesCourseIdDelete(body);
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
| **courseId** | `string` |  | [Defaults to `undefined`] |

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


## coursesCourseIdEnrollmentsPost

> ApiResponseOfEnrollmentDto coursesCourseIdEnrollmentsPost(courseId)



### Example

```ts
import {
  Configuration,
  CoursesApi,
} from '';
import type { CoursesCourseIdEnrollmentsPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CoursesApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdEnrollmentsPostRequest;

  try {
    const data = await api.coursesCourseIdEnrollmentsPost(body);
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
| **courseId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ApiResponseOfEnrollmentDto**](ApiResponseOfEnrollmentDto.md)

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


## coursesCourseIdPublishPost

> ApiResponseOfCourseDto coursesCourseIdPublishPost(courseId)



### Example

```ts
import {
  Configuration,
  CoursesApi,
} from '';
import type { CoursesCourseIdPublishPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CoursesApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdPublishPostRequest;

  try {
    const data = await api.coursesCourseIdPublishPost(body);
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
| **courseId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ApiResponseOfCourseDto**](ApiResponseOfCourseDto.md)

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


## coursesCourseIdPut

> ApiResponseOfCourseDto coursesCourseIdPut(courseId, updateCourseRequest)



### Example

```ts
import {
  Configuration,
  CoursesApi,
} from '';
import type { CoursesCourseIdPutRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CoursesApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateCourseRequest
    updateCourseRequest: ...,
  } satisfies CoursesCourseIdPutRequest;

  try {
    const data = await api.coursesCourseIdPut(body);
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
| **courseId** | `string` |  | [Defaults to `undefined`] |
| **updateCourseRequest** | [UpdateCourseRequest](UpdateCourseRequest.md) |  | |

### Return type

[**ApiResponseOfCourseDto**](ApiResponseOfCourseDto.md)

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


## coursesCourseIdThumbnailPut

> ApiResponseOfCourseThumbnailDto coursesCourseIdThumbnailPut(courseId, contentType, contentDisposition, headers, length, name, fileName)



### Example

```ts
import {
  Configuration,
  CoursesApi,
} from '';
import type { CoursesCourseIdThumbnailPutRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CoursesApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string (optional)
    contentType: contentType_example,
    // string (optional)
    contentDisposition: contentDisposition_example,
    // { [key: string]: Array<string>; } (optional)
    headers: Object,
    // CoursesCourseIdThumbnailPutRequestLength (optional)
    length: ...,
    // string (optional)
    name: name_example,
    // string (optional)
    fileName: fileName_example,
  } satisfies CoursesCourseIdThumbnailPutRequest;

  try {
    const data = await api.coursesCourseIdThumbnailPut(body);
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
| **courseId** | `string` |  | [Defaults to `undefined`] |
| **contentType** | `string` |  | [Optional] [Defaults to `undefined`] |
| **contentDisposition** | `string` |  | [Optional] [Defaults to `undefined`] |
| **headers** | `{ [key: string]: Array<string>; }` |  | [Optional] |
| **length** | [CoursesCourseIdThumbnailPutRequestLength](CoursesCourseIdThumbnailPutRequestLength.md) |  | [Optional] [Defaults to `undefined`] |
| **name** | `string` |  | [Optional] [Defaults to `undefined`] |
| **fileName** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**ApiResponseOfCourseThumbnailDto**](ApiResponseOfCourseThumbnailDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/x-www-form-urlencoded`
- **Accept**: `text/plain`, `application/json`, `text/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## coursesCourseIdUnpublishPost

> ApiResponseOfCourseDto coursesCourseIdUnpublishPost(courseId)



### Example

```ts
import {
  Configuration,
  CoursesApi,
} from '';
import type { CoursesCourseIdUnpublishPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CoursesApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdUnpublishPostRequest;

  try {
    const data = await api.coursesCourseIdUnpublishPost(body);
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
| **courseId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ApiResponseOfCourseDto**](ApiResponseOfCourseDto.md)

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


## coursesGet

> ApiResponseOfCourseCatalogPageDto coursesGet(title, category, page, pageSize)



### Example

```ts
import {
  Configuration,
  CoursesApi,
} from '';
import type { CoursesGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CoursesApi();

  const body = {
    // string (optional)
    title: title_example,
    // string (optional)
    category: category_example,
    // AdminUsersGetPageParameter (optional)
    page: 56,
    // AdminUsersGetPageSizeParameter (optional)
    pageSize: 56,
  } satisfies CoursesGetRequest;

  try {
    const data = await api.coursesGet(body);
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
| **title** | `string` |  | [Optional] [Defaults to `undefined`] |
| **category** | `string` |  | [Optional] [Defaults to `undefined`] |
| **page** | [](.md) |  | [Optional] [Defaults to `1`] |
| **pageSize** | [](.md) |  | [Optional] [Defaults to `20`] |

### Return type

[**ApiResponseOfCourseCatalogPageDto**](ApiResponseOfCourseCatalogPageDto.md)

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


## coursesPost

> ApiResponseOfCourseDto coursesPost(createCourseRequest)



### Example

```ts
import {
  Configuration,
  CoursesApi,
} from '';
import type { CoursesPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CoursesApi();

  const body = {
    // CreateCourseRequest
    createCourseRequest: ...,
  } satisfies CoursesPostRequest;

  try {
    const data = await api.coursesPost(body);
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
| **createCourseRequest** | [CreateCourseRequest](CreateCourseRequest.md) |  | |

### Return type

[**ApiResponseOfCourseDto**](ApiResponseOfCourseDto.md)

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

