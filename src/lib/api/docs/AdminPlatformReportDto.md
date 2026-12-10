
# AdminPlatformReportDto


## Properties

Name | Type
------------ | -------------
`from` | Date
`to` | Date
`totalUsers` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalCourses` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalEnrollments` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalLessonCompletions` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalQuizAttempts` | [AdminCountDtoCount](AdminCountDtoCount.md)
`totalReports` | [AdminCountDtoCount](AdminCountDtoCount.md)
`openReports` | [AdminCountDtoCount](AdminCountDtoCount.md)
`usersByRole` | [Array&lt;AdminCountDto&gt;](AdminCountDto.md)
`usersByStatus` | [Array&lt;AdminCountDto&gt;](AdminCountDto.md)
`coursesByStatus` | [Array&lt;AdminCountDto&gt;](AdminCountDto.md)
`enrollmentsByStatus` | [Array&lt;AdminCountDto&gt;](AdminCountDto.md)
`reportsByStatus` | [Array&lt;AdminCountDto&gt;](AdminCountDto.md)
`newUsers` | [AdminCountDtoCount](AdminCountDtoCount.md)
`newCourses` | [AdminCountDtoCount](AdminCountDtoCount.md)
`newEnrollments` | [AdminCountDtoCount](AdminCountDtoCount.md)
`lessonCompletions` | [AdminCountDtoCount](AdminCountDtoCount.md)
`quizAttempts` | [AdminCountDtoCount](AdminCountDtoCount.md)
`newReports` | [AdminCountDtoCount](AdminCountDtoCount.md)
`auditEvents` | [AdminCountDtoCount](AdminCountDtoCount.md)
`activityByAction` | [Array&lt;AdminCountDto&gt;](AdminCountDto.md)
`recentActivity` | [Array&lt;AdminActivityDto&gt;](AdminActivityDto.md)

## Example

```typescript
import type { AdminPlatformReportDto } from ''

// TODO: Update the object below with actual values
const example = {
  "from": null,
  "to": null,
  "totalUsers": null,
  "totalCourses": null,
  "totalEnrollments": null,
  "totalLessonCompletions": null,
  "totalQuizAttempts": null,
  "totalReports": null,
  "openReports": null,
  "usersByRole": null,
  "usersByStatus": null,
  "coursesByStatus": null,
  "enrollmentsByStatus": null,
  "reportsByStatus": null,
  "newUsers": null,
  "newCourses": null,
  "newEnrollments": null,
  "lessonCompletions": null,
  "quizAttempts": null,
  "newReports": null,
  "auditEvents": null,
  "activityByAction": null,
  "recentActivity": null,
} satisfies AdminPlatformReportDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AdminPlatformReportDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


