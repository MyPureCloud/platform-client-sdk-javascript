Platform API version: 11073




# Major Changes (39 changes)

**/api/v2/journey/outcomes/{outcomeId}** (1 change)

* Path /api/v2/journey/outcomes/{outcomeId} was removed

**/api/v2/journey/outcomes** (1 change)

* Path /api/v2/journey/outcomes was removed

**GET /api/v2/quality/forms/evaluations** (1 change)

* Parameter evaluationFormType was added

**GET /api/v2/quality/publishedforms/evaluations/divisionviews** (1 change)

* Parameter evaluationFormType was added

**GET /api/v2/quality/publishedforms/evaluations** (1 change)

* Parameter evaluationFormType was added

**GET /api/v2/quality/forms** (1 change)

* Parameter evaluationFormType was added

**GET /api/v2/quality/publishedforms** (1 change)

* Parameter evaluationFormType was added

**GET /api/v2/billing/contracts/{contractId}** (1 change)

* Parameter includeAiSubItemCharges was added

**OutcomePercentileCondition** (1 change)

* Model OutcomePercentileCondition was removed

**OutcomeProbabilityCondition** (1 change)

* Model OutcomeProbabilityCondition was removed

**OutcomeQuantileCondition** (1 change)

* Model OutcomeQuantileCondition was removed

**AssociatedValueField** (1 change)

* Model AssociatedValueField was removed

**Outcome** (1 change)

* Model Outcome was removed

**PatchAssociatedValueField** (1 change)

* Model PatchAssociatedValueField was removed

**PatchOutcome** (1 change)

* Model PatchOutcome was removed

**OutcomeRequest** (1 change)

* Model OutcomeRequest was removed

**OutcomeListing** (1 change)

* Model OutcomeListing was removed

**JourneyAggregationQuery** (1 change)

* Enum value nJourneyOutcomesAchieved was removed from property metrics

**JourneyAggregationSort** (1 change)

* Enum value nJourneyOutcomesAchieved was removed from property name

**JourneyAggregationView** (1 change)

* Enum value nJourneyOutcomesAchieved was removed from property target

**JourneyAsyncAggregationQuery** (1 change)

* Enum value nJourneyOutcomesAchieved was removed from property metrics

**ActionMap** (3 changes)

* Property triggerWithOutcomeProbabilityConditions was removed
* Property triggerWithOutcomePercentileConditions was removed
* Property triggerWithOutcomeQuantileConditions was removed

**PatchActionMap** (3 changes)

* Property triggerWithOutcomeProbabilityConditions was removed
* Property triggerWithOutcomePercentileConditions was removed
* Property triggerWithOutcomeQuantileConditions was removed

**WorkitemOnAttributeChangeCondition** (4 changes)

* Enum value queueId was removed from property attribute
* Enum value assigneeId was removed from property attribute
* Enum value languageId was removed from property attribute
* Enum value externalTag was removed from property attribute

**WorkitemOnAttributeChangeConditionUpdate** (4 changes)

* Enum value queueId was removed from property attribute
* Enum value assigneeId was removed from property attribute
* Enum value languageId was removed from property attribute
* Enum value externalTag was removed from property attribute

**BillingCharge** (4 changes)

* Property fairuseAllocation was removed
* Property fairuseAmount was removed
* Property convertedTokenCount was removed
* Property tokenConversionRate was removed


# Minor Changes (112 changes)

**/api/v2/billing/vendorusage/organizations/{organizationId}** (2 changes)

* Path was added
* Operation POST was added

**/api/v2/conversations/emails/{conversationId}/summaries** (2 changes)

* Path was added
* Operation POST was added

**/api/v2/conversations/{conversationId}/summaries/{summaryId}** (2 changes)

* Path was added
* Operation GET was added

**/api/v2/conversations/emails/summaries/preview** (2 changes)

* Path was added
* Operation POST was added

**/api/v2/conversations/all/summaries/settings** (2 changes)

* Path was added
* Operation GET was added

**/api/v2/conversations/emails/summaries/settings** (3 changes)

* Path was added
* Operation GET was added
* Operation POST was added

**/api/v2/conversations/emails/summaries/settings/{summarySettingId}** (4 changes)

* Path was added
* Operation GET was added
* Operation PUT was added
* Operation DELETE was added

**/api/v2/outbound/contactlists/{contactListId}/contacts/search/counts** (2 changes)

* Path was added
* Operation POST was added

**/api/v2/outbound/diagnostics/campaigns/currentstate/bulk** (2 changes)

* Path was added
* Operation POST was added

**/api/v2/outbound/diagnostics/campaigns/{campaignId}/currentstate** (2 changes)

* Path was added
* Operation GET was added

**/api/v2/journey/views/effort/scores** (2 changes)

* Path was added
* Operation GET was added

**/api/v2/flows/businessprocess/executions/{flowExecutionId}** (2 changes)

* Path was added
* Operation GET was added

**/api/v2/flows/businessprocess/executions** (2 changes)

* Path was added
* Operation POST was added

**AnalyticsAgentStateAgentResponse** (2 changes)

* Optional property workitemCount was added
* Optional property workitems was added

**AgentStateQueryRequest** (3 changes)

* Optional property workitemFilter was added
* Optional property workitemOrderBy was added
* Optional property workitemOrder was added

**AnalyticsAgentStateCountsResponse** (2 changes)

* Optional property workitemStatusCategoryCounts was added
* Optional property workitemAssignmentStateCounts was added

**AgentStateCountsRequest** (1 change)

* Optional property workitemFilter was added

**ReportingTurnA2AMetadata** (1 change)

* Model was added

**ReportingTurnRepetitionCheckEvent** (1 change)

* Model was added

**TextBotUserAgent** (1 change)

* Enum value LinkedIn was added to property name

**MeteredAppUsageCreate** (1 change)

* Model was added

**CaseQueryJobCreate** (2 changes)

* Enum value dateDuePlanned was added to property attributes
* Enum value dateDuePlannedDeviationSeconds was added to property attributes

**CaseQueryJobSort** (2 changes)

* Enum value dateDuePlanned was added to property name
* Enum value dateDuePlannedDeviationSeconds was added to property name

**EvaluationForm** (1 change)

* Optional property evaluationFormType was added

**AchievedOutcome** (1 change)

* selfUri is no longer readonly

**AutomatedAnswer** (2 changes)

* Optional property answerId was added
* Optional property type was added

**ConversationMessageMetadataContent** (1 change)

* Enum value Survey was added to property contentType

**Evaluation** (1 change)

* Optional property systemSubmitted was added

**EvaluationQuestionScore** (1 change)

* Optional property automatedAnswer was added

**OnDemandEmailSummaryAcceptedResponse** (1 change)

* Model was added

**ConversationContentSurvey** (1 change)

* Model was added

**ConversationMessageContent** (1 change)

* Enum value Survey was added to property contentType

**EmailSummaryCustomLabel** (1 change)

* Model was added

**EmailSummarySetting** (1 change)

* Model was added

**EmailSummarySettingParticipantLabels** (1 change)

* Model was added

**EmailSummarySettingWithTranscript** (1 change)

* Model was added

**SummarySettingsList** (1 change)

* Model was added

**SummarySettingsListItem** (1 change)

* Model was added

**EmailSummarySettingEntityListing** (1 change)

* Model was added

**ContactSearchCountResponse** (1 change)

* Model was added

**ContactSearchCountRequest** (1 change)

* Model was added

**CampaignDiagnosticCurrentState** (1 change)

* Model was added

**CampaignDiagnosticCurrentStateEntityListing** (1 change)

* Model was added

**CampaignDiagnosticUserParam** (1 change)

* Model was added

**CampaignDiagnosticValidationReport** (1 change)

* Model was added

**CampaignDiagnosticValidationReportItem** (1 change)

* Model was added

**CampaignDiagnosticCurrentStateBulkRetrieveBody** (1 change)

* Model was added

**OutcomeRef** (2 changes)

* id is no longer readonly
* selfUri is no longer readonly

**JourneyViewChartMetric** (1 change)

* Optional property isSecondaryAxis was added

**EffortScoreBands** (1 change)

* Model was added

**EffortScoreChange** (1 change)

* Model was added

**EffortScoreContributors** (1 change)

* Model was added

**EffortScoreFlow** (1 change)

* Model was added

**EffortScoreResponse** (1 change)

* Model was added

**EffortScoreTopFlows** (1 change)

* Model was added

**EffortScoreTopFlowsMeta** (1 change)

* Model was added

**EffortScoreTrends** (1 change)

* Model was added

**IpAddressRange** (2 changes)

* Enum value mcp-integrations was added to property service
* Enum value a2a-integrations was added to property service

**AgentScoringRuleActions** (1 change)

* Model was added

**AgentScoringRuleCreateEvaluationAction** (1 change)

* Model was added

**AgentScoringRulePublishEventAction** (1 change)

* Model was added

**EvaluationFormResponse** (1 change)

* Optional property evaluationFormType was added

**EvaluationResponse** (1 change)

* Optional property systemSubmitted was added

**EvaluationFormSearchResponse** (1 change)

* Optional property evaluationFormType was added

**EvaluationSearchItemResponse** (1 change)

* Optional property systemSubmitted was added

**AlertSummary** (1 change)

* Optional property anomalyEvent was added

**AnomalyEventSummary** (1 change)

* Model was added

**SentimentData** (5 changes)

* Optional property sentiments was added
* Optional property score was added
* Optional property trend was added
* Optional property trendClass was added
* Optional property mediaType was added

**SentimentItem** (1 change)

* Model was added

**SentimentItemDuration** (1 change)

* Model was added

**SentimentItemOffset** (1 change)

* Model was added

**PostTextRequest** (1 change)

* Enum value LinkedIn was added to property messagingPlatformType

**NotificationsSettings** (1 change)

* Optional property icon was added

**WorkitemParkDetail** (1 change)

* Model was added

**ParkedSettings** (1 change)

* Model was added

**WorkitemsAttributeChangeParkedSettings** (1 change)

* Model was added

**BillingCharge** (2 changes)

* Optional property freeAllocationQuantity was added
* Optional property fairUseAllocationQuantity was added

**BillingPlanItem** (1 change)

* Optional property dateFreeUntil was added

**IncomingMessageRequest** (1 change)

* Enum value LinkedIn was added to property messagingPlatformType

**BusinessProcessFlowExecution** (1 change)

* Model was added

**BusinessProcessFlowLaunchResponse** (1 change)

* Model was added

**BusinessProcessFlowLaunchRequest** (1 change)

* Model was added


# Point Changes (1 change)

**GET /api/v2/journey/segments** (1 change)

* Description was changed for parameter sortBy
