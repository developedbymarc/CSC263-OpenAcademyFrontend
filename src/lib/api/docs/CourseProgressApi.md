# CourseProgressApi

All URIs are relative to *https://localhost:7034*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**coursesCourseIdModulesModuleIdLessonsLessonIdCompletionPost**](CourseProgressApi.md#coursescourseidmodulesmoduleidlessonslessonidcompletionpost) | **POST** /Courses/{courseId}/Modules/{moduleId}/Lessons/{lessonId}/completion |  |
| [**coursesCourseIdProgressCertificateGet**](CourseProgressApi.md#coursescourseidprogresscertificateget) | **GET** /Courses/{courseId}/Progress/Certificate |  |
| [**coursesCourseIdProgressMeGet**](CourseProgressApi.md#coursescourseidprogressmeget) | **GET** /Courses/{courseId}/Progress/Me |  |
| [**coursesCourseIdProgressStudentsGet**](CourseProgressApi.md#coursescourseidprogressstudentsget) | **GET** /Courses/{courseId}/Progress/Students |  |



## coursesCourseIdModulesModuleIdLessonsLessonIdCompletionPost

> ApiResponseOfLessonCompletionDto coursesCourseIdModulesModuleIdLessonsLessonIdCompletionPost(courseId, moduleId, lessonId)



### Example

```ts
import {
  Configuration,
  CourseProgressApi,
} from '';
import type { CoursesCourseIdModulesModuleIdLessonsLessonIdCompletionPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CourseProgressApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    moduleId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    lessonId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdModulesModuleIdLessonsLessonIdCompletionPostRequest;

  try {
    const data = await api.coursesCourseIdModulesModuleIdLessonsLessonIdCompletionPost(body);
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
| **moduleId** | `string` |  | [Defaults to `undefined`] |
| **lessonId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ApiResponseOfLessonCompletionDto**](ApiResponseOfLessonCompletionDto.md)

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


## coursesCourseIdProgressCertificateGet

> coursesCourseIdProgressCertificateGet(courseId)



### Example

```ts
import {
  Configuration,
  CourseProgressApi,
} from '';
import type { CoursesCourseIdProgressCertificateGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CourseProgressApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdProgressCertificateGetRequest;

  try {
    const data = await api.coursesCourseIdProgressCertificateGet(body);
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

`void` (Empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/html`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## coursesCourseIdProgressMeGet

> ApiResponseOfCourseProgressDto coursesCourseIdProgressMeGet(courseId)



### Example

```ts
import {
  Configuration,
  CourseProgressApi,
} from '';
import type { CoursesCourseIdProgressMeGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CourseProgressApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdProgressMeGetRequest;

  try {
    const data = await api.coursesCourseIdProgressMeGet(body);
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

[**ApiResponseOfCourseProgressDto**](ApiResponseOfCourseProgressDto.md)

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


## coursesCourseIdProgressStudentsGet

> ApiResponseOfIReadOnlyListOfStudentCourseProgressDto coursesCourseIdProgressStudentsGet(courseId)



### Example

```ts
import {
  Configuration,
  CourseProgressApi,
} from '';
import type { CoursesCourseIdProgressStudentsGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new CourseProgressApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdProgressStudentsGetRequest;

  try {
    const data = await api.coursesCourseIdProgressStudentsGet(body);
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

[**ApiResponseOfIReadOnlyListOfStudentCourseProgressDto**](ApiResponseOfIReadOnlyListOfStudentCourseProgressDto.md)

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

