# AdminApi

All URIs are relative to *https://localhost:7034*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**adminCoursesCourseIdStatusPatch**](AdminApi.md#admincoursescourseidstatuspatch) | **PATCH** /Admin/courses/{courseId}/status |  |
| [**adminCoursesGet**](AdminApi.md#admincoursesget) | **GET** /Admin/courses |  |
| [**adminCreateModeratorPost**](AdminApi.md#admincreatemoderatorpost) | **POST** /Admin/create-moderator |  |
| [**adminDashboardGet**](AdminApi.md#admindashboardget) | **GET** /Admin/dashboard |  |
| [**adminDeleteModeratorModeratorIdDelete**](AdminApi.md#admindeletemoderatormoderatoriddelete) | **DELETE** /Admin/delete-moderator/{moderatorId} |  |
| [**adminLessonsLessonIdStatusPatch**](AdminApi.md#adminlessonslessonidstatuspatch) | **PATCH** /Admin/lessons/{lessonId}/status |  |
| [**adminModeratorsGet**](AdminApi.md#adminmoderatorsget) | **GET** /Admin/moderators |  |
| [**adminModulesModuleIdStatusPatch**](AdminApi.md#adminmodulesmoduleidstatuspatch) | **PATCH** /Admin/modules/{moduleId}/status |  |
| [**adminReportsPlatformGet**](AdminApi.md#adminreportsplatformget) | **GET** /Admin/reports/platform |  |
| [**adminUsersGet**](AdminApi.md#adminusersget) | **GET** /Admin/users |  |
| [**adminUsersUserIdDelete**](AdminApi.md#adminusersuseriddelete) | **DELETE** /Admin/users/{userId} |  |
| [**adminUsersUserIdStatusPatch**](AdminApi.md#adminusersuseridstatuspatch) | **PATCH** /Admin/users/{userId}/status |  |



## adminCoursesCourseIdStatusPatch

> ModelApiResponse adminCoursesCourseIdStatusPatch(courseId, updateAdminCourseStatusRequest)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminCoursesCourseIdStatusPatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateAdminCourseStatusRequest
    updateAdminCourseStatusRequest: ...,
  } satisfies AdminCoursesCourseIdStatusPatchRequest;

  try {
    const data = await api.adminCoursesCourseIdStatusPatch(body);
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
| **updateAdminCourseStatusRequest** | [UpdateAdminCourseStatusRequest](UpdateAdminCourseStatusRequest.md) |  | |

### Return type

[**ModelApiResponse**](ModelApiResponse.md)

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


## adminCoursesGet

> ApiResponseOfAdminPageDtoOfAdminCourseListItemDto adminCoursesGet(search, status, instructorId, page, pageSize)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminCoursesGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // string (optional)
    search: search_example,
    // number (optional)
    status: 56,
    // string (optional)
    instructorId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // AdminUsersGetPageParameter (optional)
    page: 56,
    // AdminUsersGetPageSizeParameter (optional)
    pageSize: 56,
  } satisfies AdminCoursesGetRequest;

  try {
    const data = await api.adminCoursesGet(body);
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
| **search** | `string` |  | [Optional] [Defaults to `undefined`] |
| **status** | `number` |  | [Optional] [Defaults to `undefined`] |
| **instructorId** | `string` |  | [Optional] [Defaults to `undefined`] |
| **page** | [](.md) |  | [Optional] [Defaults to `1`] |
| **pageSize** | [](.md) |  | [Optional] [Defaults to `20`] |

### Return type

[**ApiResponseOfAdminPageDtoOfAdminCourseListItemDto**](ApiResponseOfAdminPageDtoOfAdminCourseListItemDto.md)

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


## adminCreateModeratorPost

> ModelApiResponse adminCreateModeratorPost(signUpDto)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminCreateModeratorPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // SignUpDto
    signUpDto: ...,
  } satisfies AdminCreateModeratorPostRequest;

  try {
    const data = await api.adminCreateModeratorPost(body);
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
| **signUpDto** | [SignUpDto](SignUpDto.md) |  | |

### Return type

[**ModelApiResponse**](ModelApiResponse.md)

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


## adminDashboardGet

> ApiResponseOfAdminPlatformReportDto adminDashboardGet()



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminDashboardGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  try {
    const data = await api.adminDashboardGet();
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

[**ApiResponseOfAdminPlatformReportDto**](ApiResponseOfAdminPlatformReportDto.md)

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


## adminDeleteModeratorModeratorIdDelete

> ModelApiResponse adminDeleteModeratorModeratorIdDelete(moderatorId)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminDeleteModeratorModeratorIdDeleteRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // string
    moderatorId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies AdminDeleteModeratorModeratorIdDeleteRequest;

  try {
    const data = await api.adminDeleteModeratorModeratorIdDelete(body);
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
| **moderatorId** | `string` |  | [Defaults to `undefined`] |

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


## adminLessonsLessonIdStatusPatch

> ModelApiResponse adminLessonsLessonIdStatusPatch(lessonId, updateAdminLessonStatusRequest)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminLessonsLessonIdStatusPatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // string
    lessonId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateAdminLessonStatusRequest
    updateAdminLessonStatusRequest: ...,
  } satisfies AdminLessonsLessonIdStatusPatchRequest;

  try {
    const data = await api.adminLessonsLessonIdStatusPatch(body);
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
| **lessonId** | `string` |  | [Defaults to `undefined`] |
| **updateAdminLessonStatusRequest** | [UpdateAdminLessonStatusRequest](UpdateAdminLessonStatusRequest.md) |  | |

### Return type

[**ModelApiResponse**](ModelApiResponse.md)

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


## adminModeratorsGet

> ApiResponseOfIEnumerableOfGetAllModeratorsDto adminModeratorsGet()



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminModeratorsGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  try {
    const data = await api.adminModeratorsGet();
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

[**ApiResponseOfIEnumerableOfGetAllModeratorsDto**](ApiResponseOfIEnumerableOfGetAllModeratorsDto.md)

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


## adminModulesModuleIdStatusPatch

> ModelApiResponse adminModulesModuleIdStatusPatch(moduleId, updateAdminModuleStatusRequest)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminModulesModuleIdStatusPatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // string
    moduleId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateAdminModuleStatusRequest
    updateAdminModuleStatusRequest: ...,
  } satisfies AdminModulesModuleIdStatusPatchRequest;

  try {
    const data = await api.adminModulesModuleIdStatusPatch(body);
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
| **moduleId** | `string` |  | [Defaults to `undefined`] |
| **updateAdminModuleStatusRequest** | [UpdateAdminModuleStatusRequest](UpdateAdminModuleStatusRequest.md) |  | |

### Return type

[**ModelApiResponse**](ModelApiResponse.md)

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


## adminReportsPlatformGet

> ApiResponseOfAdminPlatformReportDto adminReportsPlatformGet(from, to)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminReportsPlatformGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // Date (optional)
    from: 2013-10-20T19:20:30+01:00,
    // Date (optional)
    to: 2013-10-20T19:20:30+01:00,
  } satisfies AdminReportsPlatformGetRequest;

  try {
    const data = await api.adminReportsPlatformGet(body);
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
| **from** | `Date` |  | [Optional] [Defaults to `undefined`] |
| **to** | `Date` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**ApiResponseOfAdminPlatformReportDto**](ApiResponseOfAdminPlatformReportDto.md)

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


## adminUsersGet

> ApiResponseOfAdminPageDtoOfAdminUserListItemDto adminUsersGet(search, status, role, page, pageSize)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminUsersGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // string (optional)
    search: search_example,
    // number (optional)
    status: 56,
    // string (optional)
    role: role_example,
    // AdminUsersGetPageParameter (optional)
    page: 56,
    // AdminUsersGetPageSizeParameter (optional)
    pageSize: 56,
  } satisfies AdminUsersGetRequest;

  try {
    const data = await api.adminUsersGet(body);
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
| **search** | `string` |  | [Optional] [Defaults to `undefined`] |
| **status** | `number` |  | [Optional] [Defaults to `undefined`] |
| **role** | `string` |  | [Optional] [Defaults to `undefined`] |
| **page** | [](.md) |  | [Optional] [Defaults to `1`] |
| **pageSize** | [](.md) |  | [Optional] [Defaults to `20`] |

### Return type

[**ApiResponseOfAdminPageDtoOfAdminUserListItemDto**](ApiResponseOfAdminPageDtoOfAdminUserListItemDto.md)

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


## adminUsersUserIdDelete

> ModelApiResponse adminUsersUserIdDelete(userId)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminUsersUserIdDeleteRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // string
    userId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies AdminUsersUserIdDeleteRequest;

  try {
    const data = await api.adminUsersUserIdDelete(body);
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
| **userId** | `string` |  | [Defaults to `undefined`] |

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


## adminUsersUserIdStatusPatch

> ModelApiResponse adminUsersUserIdStatusPatch(userId, updateAdminUserStatusRequest)



### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminUsersUserIdStatusPatchRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new AdminApi();

  const body = {
    // string
    userId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // UpdateAdminUserStatusRequest
    updateAdminUserStatusRequest: ...,
  } satisfies AdminUsersUserIdStatusPatchRequest;

  try {
    const data = await api.adminUsersUserIdStatusPatch(body);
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
| **userId** | `string` |  | [Defaults to `undefined`] |
| **updateAdminUserStatusRequest** | [UpdateAdminUserStatusRequest](UpdateAdminUserStatusRequest.md) |  | |

### Return type

[**ModelApiResponse**](ModelApiResponse.md)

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

