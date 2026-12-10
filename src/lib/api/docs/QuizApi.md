# QuizApi

All URIs are relative to *https://localhost:7034*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**coursesCourseIdModulesModuleIdQuizzesGet**](QuizApi.md#coursescourseidmodulesmoduleidquizzesget) | **GET** /Courses/{courseId}/Modules/{moduleId}/Quizzes |  |
| [**coursesCourseIdModulesModuleIdQuizzesPost**](QuizApi.md#coursescourseidmodulesmoduleidquizzespost) | **POST** /Courses/{courseId}/Modules/{moduleId}/Quizzes |  |



## coursesCourseIdModulesModuleIdQuizzesGet

> ApiResponseOfIReadOnlyListOfQuizDto coursesCourseIdModulesModuleIdQuizzesGet(courseId, moduleId)



### Example

```ts
import {
  Configuration,
  QuizApi,
} from '';
import type { CoursesCourseIdModulesModuleIdQuizzesGetRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new QuizApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    moduleId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies CoursesCourseIdModulesModuleIdQuizzesGetRequest;

  try {
    const data = await api.coursesCourseIdModulesModuleIdQuizzesGet(body);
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

### Return type

[**ApiResponseOfIReadOnlyListOfQuizDto**](ApiResponseOfIReadOnlyListOfQuizDto.md)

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


## coursesCourseIdModulesModuleIdQuizzesPost

> ApiResponseOfQuizDto coursesCourseIdModulesModuleIdQuizzesPost(courseId, moduleId, createQuizRequest)



### Example

```ts
import {
  Configuration,
  QuizApi,
} from '';
import type { CoursesCourseIdModulesModuleIdQuizzesPostRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new QuizApi();

  const body = {
    // string
    courseId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    moduleId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // CreateQuizRequest
    createQuizRequest: ...,
  } satisfies CoursesCourseIdModulesModuleIdQuizzesPostRequest;

  try {
    const data = await api.coursesCourseIdModulesModuleIdQuizzesPost(body);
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
| **createQuizRequest** | [CreateQuizRequest](CreateQuizRequest.md) |  | |

### Return type

[**ApiResponseOfQuizDto**](ApiResponseOfQuizDto.md)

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

