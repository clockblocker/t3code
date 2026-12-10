import type * as Schema from "effect/Schema";

import * as CodexSchema from "./schema.gen.ts";

export interface V1Schemas {
  readonly InitializeParams: Schema.Codec<CodexSchema.V1InitializeParams>;
  readonly InitializeResponse: Schema.Codec<CodexSchema.V1InitializeResponse>;
}

export const v1: V1Schemas = {
  InitializeParams: CodexSchema.V1InitializeParams,
  InitializeResponse: CodexSchema.V1InitializeResponse,
};

export interface V2Schemas {
  readonly AccountLoginCompletedNotification: Schema.Codec<CodexSchema.V2AccountLoginCompletedNotification>;
  readonly AccountRateLimitsUpdatedNotification: Schema.Codec<CodexSchema.V2AccountRateLimitsUpdatedNotification>;
  readonly AccountUpdatedNotification: Schema.Codec<CodexSchema.V2AccountUpdatedNotification>;
  readonly AgentMessageDeltaNotification: Schema.Codec<CodexSchema.V2AgentMessageDeltaNotification>;
  readonly AppListUpdatedNotification: Schema.Codec<CodexSchema.V2AppListUpdatedNotification>;
  readonly AppsInstalledParams: Schema.Codec<CodexSchema.V2AppsInstalledParams>;
  readonly AppsInstalledResponse: Schema.Codec<CodexSchema.V2AppsInstalledResponse>;
  readonly AppsListParams: Schema.Codec<CodexSchema.V2AppsListParams>;
  readonly AppsListResponse: Schema.Codec<CodexSchema.V2AppsListResponse>;
  readonly AppsReadParams: Schema.Codec<CodexSchema.V2AppsReadParams>;
  readonly AppsReadResponse: Schema.Codec<CodexSchema.V2AppsReadResponse>;
  readonly AuthRecoveryNotification: Schema.Codec<CodexSchema.V2AuthRecoveryNotification>;
  readonly CancelLoginAccountParams: Schema.Codec<CodexSchema.V2CancelLoginAccountParams>;
  readonly CancelLoginAccountResponse: Schema.Codec<CodexSchema.V2CancelLoginAccountResponse>;
  readonly CommandExecOutputDeltaNotification: Schema.Codec<CodexSchema.V2CommandExecOutputDeltaNotification>;
  readonly CommandExecParams: Schema.Codec<CodexSchema.V2CommandExecParams>;
  readonly CommandExecResizeParams: Schema.Codec<CodexSchema.V2CommandExecResizeParams>;
  readonly CommandExecResizeResponse: Schema.Codec<CodexSchema.V2CommandExecResizeResponse>;
  readonly CommandExecResponse: Schema.Codec<CodexSchema.V2CommandExecResponse>;
  readonly CommandExecTerminateParams: Schema.Codec<CodexSchema.V2CommandExecTerminateParams>;
  readonly CommandExecTerminateResponse: Schema.Codec<CodexSchema.V2CommandExecTerminateResponse>;
  readonly CommandExecutionOutputDeltaNotification: Schema.Codec<CodexSchema.V2CommandExecutionOutputDeltaNotification>;
  readonly CommandExecWriteParams: Schema.Codec<CodexSchema.V2CommandExecWriteParams>;
  readonly CommandExecWriteResponse: Schema.Codec<CodexSchema.V2CommandExecWriteResponse>;
  readonly ConfigBatchWriteParams: Schema.Codec<CodexSchema.V2ConfigBatchWriteParams>;
  readonly ConfigReadParams: Schema.Codec<CodexSchema.V2ConfigReadParams>;
  readonly ConfigReadResponse: Schema.Codec<CodexSchema.V2ConfigReadResponse>;
  readonly ConfigRequirementsReadResponse: Schema.Codec<CodexSchema.V2ConfigRequirementsReadResponse>;
  readonly ConfigValueWriteParams: Schema.Codec<CodexSchema.V2ConfigValueWriteParams>;
  readonly ConfigWarningNotification: Schema.Codec<CodexSchema.V2ConfigWarningNotification>;
  readonly ConfigWriteResponse: Schema.Codec<CodexSchema.V2ConfigWriteResponse>;
  readonly ConsumeAccountRateLimitResetCreditParams: Schema.Codec<CodexSchema.V2ConsumeAccountRateLimitResetCreditParams>;
  readonly ConsumeAccountRateLimitResetCreditResponse: Schema.Codec<CodexSchema.V2ConsumeAccountRateLimitResetCreditResponse>;
  readonly ContextCompactedNotification: Schema.Codec<CodexSchema.V2ContextCompactedNotification>;
  readonly DeprecationNoticeNotification: Schema.Codec<CodexSchema.V2DeprecationNoticeNotification>;
  readonly EnvironmentConnectionNotification: Schema.Codec<CodexSchema.V2EnvironmentConnectionNotification>;
  readonly ErrorNotification: Schema.Codec<CodexSchema.V2ErrorNotification>;
  readonly ExperimentalFeatureEnablementSetParams: Schema.Codec<CodexSchema.V2ExperimentalFeatureEnablementSetParams>;
  readonly ExperimentalFeatureEnablementSetResponse: Schema.Codec<CodexSchema.V2ExperimentalFeatureEnablementSetResponse>;
  readonly ExperimentalFeatureListParams: Schema.Codec<CodexSchema.V2ExperimentalFeatureListParams>;
  readonly ExperimentalFeatureListResponse: Schema.Codec<CodexSchema.V2ExperimentalFeatureListResponse>;
  readonly ExternalAgentConfigDetectParams: Schema.Codec<CodexSchema.V2ExternalAgentConfigDetectParams>;
  readonly ExternalAgentConfigDetectResponse: Schema.Codec<CodexSchema.V2ExternalAgentConfigDetectResponse>;
  readonly ExternalAgentConfigImportCompletedNotification: Schema.Codec<CodexSchema.V2ExternalAgentConfigImportCompletedNotification>;
  readonly ExternalAgentConfigImportHistoriesReadResponse: Schema.Codec<CodexSchema.V2ExternalAgentConfigImportHistoriesReadResponse>;
  readonly ExternalAgentConfigImportHistoryRecordParams: Schema.Codec<CodexSchema.V2ExternalAgentConfigImportHistoryRecordParams>;
  readonly ExternalAgentConfigImportHistoryRecordResponse: Schema.Codec<CodexSchema.V2ExternalAgentConfigImportHistoryRecordResponse>;
  readonly ExternalAgentConfigImportParams: Schema.Codec<CodexSchema.V2ExternalAgentConfigImportParams>;
  readonly ExternalAgentConfigImportProgressNotification: Schema.Codec<CodexSchema.V2ExternalAgentConfigImportProgressNotification>;
  readonly ExternalAgentConfigImportResponse: Schema.Codec<CodexSchema.V2ExternalAgentConfigImportResponse>;
  readonly FeedbackUploadParams: Schema.Codec<CodexSchema.V2FeedbackUploadParams>;
  readonly FeedbackUploadResponse: Schema.Codec<CodexSchema.V2FeedbackUploadResponse>;
  readonly FileChangeOutputDeltaNotification: Schema.Codec<CodexSchema.V2FileChangeOutputDeltaNotification>;
  readonly FileChangePatchUpdatedNotification: Schema.Codec<CodexSchema.V2FileChangePatchUpdatedNotification>;
  readonly FsChangedNotification: Schema.Codec<CodexSchema.V2FsChangedNotification>;
  readonly FsCopyParams: Schema.Codec<CodexSchema.V2FsCopyParams>;
  readonly FsCopyResponse: Schema.Codec<CodexSchema.V2FsCopyResponse>;
  readonly FsCreateDirectoryParams: Schema.Codec<CodexSchema.V2FsCreateDirectoryParams>;
  readonly FsCreateDirectoryResponse: Schema.Codec<CodexSchema.V2FsCreateDirectoryResponse>;
  readonly FsGetMetadataParams: Schema.Codec<CodexSchema.V2FsGetMetadataParams>;
  readonly FsGetMetadataResponse: Schema.Codec<CodexSchema.V2FsGetMetadataResponse>;
  readonly FsReadDirectoryParams: Schema.Codec<CodexSchema.V2FsReadDirectoryParams>;
  readonly FsReadDirectoryResponse: Schema.Codec<CodexSchema.V2FsReadDirectoryResponse>;
  readonly FsReadFileParams: Schema.Codec<CodexSchema.V2FsReadFileParams>;
  readonly FsReadFileResponse: Schema.Codec<CodexSchema.V2FsReadFileResponse>;
  readonly FsRemoveParams: Schema.Codec<CodexSchema.V2FsRemoveParams>;
  readonly FsRemoveResponse: Schema.Codec<CodexSchema.V2FsRemoveResponse>;
  readonly FsUnwatchParams: Schema.Codec<CodexSchema.V2FsUnwatchParams>;
  readonly FsUnwatchResponse: Schema.Codec<CodexSchema.V2FsUnwatchResponse>;
  readonly FsWatchParams: Schema.Codec<CodexSchema.V2FsWatchParams>;
  readonly FsWatchResponse: Schema.Codec<CodexSchema.V2FsWatchResponse>;
  readonly FsWriteFileParams: Schema.Codec<CodexSchema.V2FsWriteFileParams>;
  readonly FsWriteFileResponse: Schema.Codec<CodexSchema.V2FsWriteFileResponse>;
  readonly GatewayOAuthCancelResponse: Schema.Codec<CodexSchema.V2GatewayOAuthCancelResponse>;
  readonly GatewayOAuthChangedNotification: Schema.Codec<CodexSchema.V2GatewayOAuthChangedNotification>;
  readonly GatewayOAuthLoginResponse: Schema.Codec<CodexSchema.V2GatewayOAuthLoginResponse>;
  readonly GatewayOAuthReadResponse: Schema.Codec<CodexSchema.V2GatewayOAuthReadResponse>;
  readonly GetAccountParams: Schema.Codec<CodexSchema.V2GetAccountParams>;
  readonly GetAccountRateLimitsResponse: Schema.Codec<CodexSchema.V2GetAccountRateLimitsResponse>;
  readonly GetAccountResponse: Schema.Codec<CodexSchema.V2GetAccountResponse>;
  readonly GetAccountTokenUsageResponse: Schema.Codec<CodexSchema.V2GetAccountTokenUsageResponse>;
  readonly GetWorkspaceMessagesResponse: Schema.Codec<CodexSchema.V2GetWorkspaceMessagesResponse>;
  readonly GuardianWarningNotification: Schema.Codec<CodexSchema.V2GuardianWarningNotification>;
  readonly HookCompletedNotification: Schema.Codec<CodexSchema.V2HookCompletedNotification>;
  readonly HooksListParams: Schema.Codec<CodexSchema.V2HooksListParams>;
  readonly HooksListResponse: Schema.Codec<CodexSchema.V2HooksListResponse>;
  readonly HookStartedNotification: Schema.Codec<CodexSchema.V2HookStartedNotification>;
  readonly ItemCompletedNotification: Schema.Codec<CodexSchema.V2ItemCompletedNotification>;
  readonly ItemGuardianApprovalReviewCompletedNotification: Schema.Codec<CodexSchema.V2ItemGuardianApprovalReviewCompletedNotification>;
  readonly ItemGuardianApprovalReviewStartedNotification: Schema.Codec<CodexSchema.V2ItemGuardianApprovalReviewStartedNotification>;
  readonly ItemStartedNotification: Schema.Codec<CodexSchema.V2ItemStartedNotification>;
  readonly ListMcpServerStatusParams: Schema.Codec<CodexSchema.V2ListMcpServerStatusParams>;
  readonly ListMcpServerStatusResponse: Schema.Codec<CodexSchema.V2ListMcpServerStatusResponse>;
  readonly LoginAccountParams: Schema.Codec<CodexSchema.V2LoginAccountParams>;
  readonly LoginAccountResponse: Schema.Codec<CodexSchema.V2LoginAccountResponse>;
  readonly LogoutAccountResponse: Schema.Codec<CodexSchema.V2LogoutAccountResponse>;
  readonly MarketplaceAddParams: Schema.Codec<CodexSchema.V2MarketplaceAddParams>;
  readonly MarketplaceAddResponse: Schema.Codec<CodexSchema.V2MarketplaceAddResponse>;
  readonly MarketplaceRemoveParams: Schema.Codec<CodexSchema.V2MarketplaceRemoveParams>;
  readonly MarketplaceRemoveResponse: Schema.Codec<CodexSchema.V2MarketplaceRemoveResponse>;
  readonly MarketplaceUpgradeParams: Schema.Codec<CodexSchema.V2MarketplaceUpgradeParams>;
  readonly MarketplaceUpgradeResponse: Schema.Codec<CodexSchema.V2MarketplaceUpgradeResponse>;
  readonly McpResourceReadParams: Schema.Codec<CodexSchema.V2McpResourceReadParams>;
  readonly McpResourceReadResponse: Schema.Codec<CodexSchema.V2McpResourceReadResponse>;
  readonly McpServerEventStreamNotification: Schema.Codec<CodexSchema.V2McpServerEventStreamNotification>;
  readonly McpServerOauthLoginCompletedNotification: Schema.Codec<CodexSchema.V2McpServerOauthLoginCompletedNotification>;
  readonly McpServerOauthLoginParams: Schema.Codec<CodexSchema.V2McpServerOauthLoginParams>;
  readonly McpServerOauthLoginResponse: Schema.Codec<CodexSchema.V2McpServerOauthLoginResponse>;
  readonly McpServerRefreshResponse: Schema.Codec<CodexSchema.V2McpServerRefreshResponse>;
  readonly McpServerStatusUpdatedNotification: Schema.Codec<CodexSchema.V2McpServerStatusUpdatedNotification>;
  readonly McpServerToolCallParams: Schema.Codec<CodexSchema.V2McpServerToolCallParams>;
  readonly McpServerToolCallResponse: Schema.Codec<CodexSchema.V2McpServerToolCallResponse>;
  readonly McpToolCallProgressNotification: Schema.Codec<CodexSchema.V2McpToolCallProgressNotification>;
  readonly ModelListParams: Schema.Codec<CodexSchema.V2ModelListParams>;
  readonly ModelListResponse: Schema.Codec<CodexSchema.V2ModelListResponse>;
  readonly ModelProviderCapabilitiesReadParams: Schema.Codec<CodexSchema.V2ModelProviderCapabilitiesReadParams>;
  readonly ModelProviderCapabilitiesReadResponse: Schema.Codec<CodexSchema.V2ModelProviderCapabilitiesReadResponse>;
  readonly ModelReroutedNotification: Schema.Codec<CodexSchema.V2ModelReroutedNotification>;
  readonly ModelSafetyBufferingUpdatedNotification: Schema.Codec<CodexSchema.V2ModelSafetyBufferingUpdatedNotification>;
  readonly ModelVerificationNotification: Schema.Codec<CodexSchema.V2ModelVerificationNotification>;
  readonly NullableGetAccountRateLimitsParams: Schema.Codec<CodexSchema.V2NullableGetAccountRateLimitsParams>;
  readonly NullableGetAccountTokenUsageParams: Schema.Codec<CodexSchema.V2NullableGetAccountTokenUsageParams>;
  readonly PermissionProfileListParams: Schema.Codec<CodexSchema.V2PermissionProfileListParams>;
  readonly PermissionProfileListResponse: Schema.Codec<CodexSchema.V2PermissionProfileListResponse>;
  readonly PlanDeltaNotification: Schema.Codec<CodexSchema.V2PlanDeltaNotification>;
  readonly PluginInstalledParams: Schema.Codec<CodexSchema.V2PluginInstalledParams>;
  readonly PluginInstalledResponse: Schema.Codec<CodexSchema.V2PluginInstalledResponse>;
  readonly PluginInstallParams: Schema.Codec<CodexSchema.V2PluginInstallParams>;
  readonly PluginInstallResponse: Schema.Codec<CodexSchema.V2PluginInstallResponse>;
  readonly PluginListParams: Schema.Codec<CodexSchema.V2PluginListParams>;
  readonly PluginListResponse: Schema.Codec<CodexSchema.V2PluginListResponse>;
  readonly PluginReadParams: Schema.Codec<CodexSchema.V2PluginReadParams>;
  readonly PluginReadResponse: Schema.Codec<CodexSchema.V2PluginReadResponse>;
  readonly PluginReconcileParams: Schema.Codec<CodexSchema.V2PluginReconcileParams>;
  readonly PluginReconcileResponse: Schema.Codec<CodexSchema.V2PluginReconcileResponse>;
  readonly PluginShareCheckoutParams: Schema.Codec<CodexSchema.V2PluginShareCheckoutParams>;
  readonly PluginShareCheckoutResponse: Schema.Codec<CodexSchema.V2PluginShareCheckoutResponse>;
  readonly PluginShareDeleteParams: Schema.Codec<CodexSchema.V2PluginShareDeleteParams>;
  readonly PluginShareDeleteResponse: Schema.Codec<CodexSchema.V2PluginShareDeleteResponse>;
  readonly PluginShareListParams: Schema.Codec<CodexSchema.V2PluginShareListParams>;
  readonly PluginShareListResponse: Schema.Codec<CodexSchema.V2PluginShareListResponse>;
  readonly PluginShareSaveParams: Schema.Codec<CodexSchema.V2PluginShareSaveParams>;
  readonly PluginShareSaveResponse: Schema.Codec<CodexSchema.V2PluginShareSaveResponse>;
  readonly PluginShareUpdateTargetsParams: Schema.Codec<CodexSchema.V2PluginShareUpdateTargetsParams>;
  readonly PluginShareUpdateTargetsResponse: Schema.Codec<CodexSchema.V2PluginShareUpdateTargetsResponse>;
  readonly PluginSkillReadParams: Schema.Codec<CodexSchema.V2PluginSkillReadParams>;
  readonly PluginSkillReadResponse: Schema.Codec<CodexSchema.V2PluginSkillReadResponse>;
  readonly PluginUninstallParams: Schema.Codec<CodexSchema.V2PluginUninstallParams>;
  readonly PluginUninstallResponse: Schema.Codec<CodexSchema.V2PluginUninstallResponse>;
  readonly ProcessExitedNotification: Schema.Codec<CodexSchema.V2ProcessExitedNotification>;
  readonly ProcessOutputDeltaNotification: Schema.Codec<CodexSchema.V2ProcessOutputDeltaNotification>;
  readonly ProjectChangedNotification: Schema.Codec<CodexSchema.V2ProjectChangedNotification>;
  readonly RawResponseCompletedNotification: Schema.Codec<CodexSchema.V2RawResponseCompletedNotification>;
  readonly RawResponseItemCompletedNotification: Schema.Codec<CodexSchema.V2RawResponseItemCompletedNotification>;
  readonly ReasoningSummaryPartAddedNotification: Schema.Codec<CodexSchema.V2ReasoningSummaryPartAddedNotification>;
  readonly ReasoningSummaryTextDeltaNotification: Schema.Codec<CodexSchema.V2ReasoningSummaryTextDeltaNotification>;
  readonly ReasoningTextDeltaNotification: Schema.Codec<CodexSchema.V2ReasoningTextDeltaNotification>;
  readonly RemoteControlStatusChangedNotification: Schema.Codec<CodexSchema.V2RemoteControlStatusChangedNotification>;
  readonly ReviewStartParams: Schema.Codec<CodexSchema.V2ReviewStartParams>;
  readonly ReviewStartResponse: Schema.Codec<CodexSchema.V2ReviewStartResponse>;
  readonly SendAddCreditsNudgeEmailParams: Schema.Codec<CodexSchema.V2SendAddCreditsNudgeEmailParams>;
  readonly SendAddCreditsNudgeEmailResponse: Schema.Codec<CodexSchema.V2SendAddCreditsNudgeEmailResponse>;
  readonly ServerRequestResolvedNotification: Schema.Codec<CodexSchema.V2ServerRequestResolvedNotification>;
  readonly SkillsChangedNotification: Schema.Codec<CodexSchema.V2SkillsChangedNotification>;
  readonly SkillsConfigWriteParams: Schema.Codec<CodexSchema.V2SkillsConfigWriteParams>;
  readonly SkillsConfigWriteResponse: Schema.Codec<CodexSchema.V2SkillsConfigWriteResponse>;
  readonly SkillsExtraRootsSetParams: Schema.Codec<CodexSchema.V2SkillsExtraRootsSetParams>;
  readonly SkillsExtraRootsSetResponse: Schema.Codec<CodexSchema.V2SkillsExtraRootsSetResponse>;
  readonly SkillsListParams: Schema.Codec<CodexSchema.V2SkillsListParams>;
  readonly SkillsListResponse: Schema.Codec<CodexSchema.V2SkillsListResponse>;
  readonly StrictReviewRequiredNotification: Schema.Codec<CodexSchema.V2StrictReviewRequiredNotification>;
  readonly TerminalInteractionNotification: Schema.Codec<CodexSchema.V2TerminalInteractionNotification>;
  readonly ThreadApproveGuardianDeniedActionParams: Schema.Codec<CodexSchema.V2ThreadApproveGuardianDeniedActionParams>;
  readonly ThreadApproveGuardianDeniedActionResponse: Schema.Codec<CodexSchema.V2ThreadApproveGuardianDeniedActionResponse>;
  readonly ThreadArchivedNotification: Schema.Codec<CodexSchema.V2ThreadArchivedNotification>;
  readonly ThreadArchiveParams: Schema.Codec<CodexSchema.V2ThreadArchiveParams>;
  readonly ThreadArchiveResponse: Schema.Codec<CodexSchema.V2ThreadArchiveResponse>;
  readonly ThreadAttachmentAddParams: Schema.Codec<CodexSchema.V2ThreadAttachmentAddParams>;
  readonly ThreadAttachmentAddResponse: Schema.Codec<CodexSchema.V2ThreadAttachmentAddResponse>;
  readonly ThreadAttachmentListParams: Schema.Codec<CodexSchema.V2ThreadAttachmentListParams>;
  readonly ThreadAttachmentListResponse: Schema.Codec<CodexSchema.V2ThreadAttachmentListResponse>;
  readonly ThreadAttachmentRemoveParams: Schema.Codec<CodexSchema.V2ThreadAttachmentRemoveParams>;
  readonly ThreadAttachmentRemoveResponse: Schema.Codec<CodexSchema.V2ThreadAttachmentRemoveResponse>;
  readonly ThreadAttachmentUpdatedNotification: Schema.Codec<CodexSchema.V2ThreadAttachmentUpdatedNotification>;
  readonly ThreadClosedNotification: Schema.Codec<CodexSchema.V2ThreadClosedNotification>;
  readonly ThreadCompactStartParams: Schema.Codec<CodexSchema.V2ThreadCompactStartParams>;
  readonly ThreadCompactStartResponse: Schema.Codec<CodexSchema.V2ThreadCompactStartResponse>;
  readonly ThreadDeletedNotification: Schema.Codec<CodexSchema.V2ThreadDeletedNotification>;
  readonly ThreadDeleteParams: Schema.Codec<CodexSchema.V2ThreadDeleteParams>;
  readonly ThreadDeleteResponse: Schema.Codec<CodexSchema.V2ThreadDeleteResponse>;
  readonly ThreadForkParams: Schema.Codec<CodexSchema.V2ThreadForkParams>;
  readonly ThreadForkResponse: Schema.Codec<CodexSchema.V2ThreadForkResponse>;
  readonly ThreadGoalClearedNotification: Schema.Codec<CodexSchema.V2ThreadGoalClearedNotification>;
  readonly ThreadGoalClearParams: Schema.Codec<CodexSchema.V2ThreadGoalClearParams>;
  readonly ThreadGoalClearResponse: Schema.Codec<CodexSchema.V2ThreadGoalClearResponse>;
  readonly ThreadGoalGetParams: Schema.Codec<CodexSchema.V2ThreadGoalGetParams>;
  readonly ThreadGoalGetResponse: Schema.Codec<CodexSchema.V2ThreadGoalGetResponse>;
  readonly ThreadGoalSetParams: Schema.Codec<CodexSchema.V2ThreadGoalSetParams>;
  readonly ThreadGoalSetResponse: Schema.Codec<CodexSchema.V2ThreadGoalSetResponse>;
  readonly ThreadGoalUpdatedNotification: Schema.Codec<CodexSchema.V2ThreadGoalUpdatedNotification>;
  readonly ThreadInjectItemsParams: Schema.Codec<CodexSchema.V2ThreadInjectItemsParams>;
  readonly ThreadInjectItemsResponse: Schema.Codec<CodexSchema.V2ThreadInjectItemsResponse>;
  readonly ThreadItemsListParams: Schema.Codec<CodexSchema.V2ThreadItemsListParams>;
  readonly ThreadItemsListResponse: Schema.Codec<CodexSchema.V2ThreadItemsListResponse>;
  readonly ThreadListParams: Schema.Codec<CodexSchema.V2ThreadListParams>;
  readonly ThreadListResponse: Schema.Codec<CodexSchema.V2ThreadListResponse>;
  readonly ThreadLoadedListParams: Schema.Codec<CodexSchema.V2ThreadLoadedListParams>;
  readonly ThreadLoadedListResponse: Schema.Codec<CodexSchema.V2ThreadLoadedListResponse>;
  readonly ThreadMetadataUpdateParams: Schema.Codec<CodexSchema.V2ThreadMetadataUpdateParams>;
  readonly ThreadMetadataUpdateResponse: Schema.Codec<CodexSchema.V2ThreadMetadataUpdateResponse>;
  readonly ThreadNameUpdatedNotification: Schema.Codec<CodexSchema.V2ThreadNameUpdatedNotification>;
  readonly ThreadProjectUpdatedNotification: Schema.Codec<CodexSchema.V2ThreadProjectUpdatedNotification>;
  readonly ThreadQueueChangedNotification: Schema.Codec<CodexSchema.V2ThreadQueueChangedNotification>;
  readonly ThreadReadParams: Schema.Codec<CodexSchema.V2ThreadReadParams>;
  readonly ThreadReadResponse: Schema.Codec<CodexSchema.V2ThreadReadResponse>;
  readonly ThreadRealtimeClosedNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeClosedNotification>;
  readonly ThreadRealtimeErrorNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeErrorNotification>;
  readonly ThreadRealtimeItemAddedNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeItemAddedNotification>;
  readonly ThreadRealtimeItemCompletedNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeItemCompletedNotification>;
  readonly ThreadRealtimeItemStartedNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeItemStartedNotification>;
  readonly ThreadRealtimeItemTranscriptDeltaNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeItemTranscriptDeltaNotification>;
  readonly ThreadRealtimeOutputAudioDeltaNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeOutputAudioDeltaNotification>;
  readonly ThreadRealtimeSdpNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeSdpNotification>;
  readonly ThreadRealtimeStartedNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeStartedNotification>;
  readonly ThreadRealtimeTranscriptDeltaNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeTranscriptDeltaNotification>;
  readonly ThreadRealtimeTranscriptDoneNotification: Schema.Codec<CodexSchema.V2ThreadRealtimeTranscriptDoneNotification>;
  readonly ThreadResumeParams: Schema.Codec<CodexSchema.V2ThreadResumeParams>;
  readonly ThreadResumeResponse: Schema.Codec<CodexSchema.V2ThreadResumeResponse>;
  readonly ThreadRevertedNotification: Schema.Codec<CodexSchema.V2ThreadRevertedNotification>;
  readonly ThreadRevertParams: Schema.Codec<CodexSchema.V2ThreadRevertParams>;
  readonly ThreadRevertResponse: Schema.Codec<CodexSchema.V2ThreadRevertResponse>;
  readonly ThreadSectionCreateParams: Schema.Codec<CodexSchema.V2ThreadSectionCreateParams>;
  readonly ThreadSectionCreateResponse: Schema.Codec<CodexSchema.V2ThreadSectionCreateResponse>;
  readonly ThreadSectionDeleteParams: Schema.Codec<CodexSchema.V2ThreadSectionDeleteParams>;
  readonly ThreadSectionDeleteResponse: Schema.Codec<CodexSchema.V2ThreadSectionDeleteResponse>;
  readonly ThreadSectionListParams: Schema.Codec<CodexSchema.V2ThreadSectionListParams>;
  readonly ThreadSectionListResponse: Schema.Codec<CodexSchema.V2ThreadSectionListResponse>;
  readonly ThreadSectionMoveParams: Schema.Codec<CodexSchema.V2ThreadSectionMoveParams>;
  readonly ThreadSectionMoveResponse: Schema.Codec<CodexSchema.V2ThreadSectionMoveResponse>;
  readonly ThreadSectionUpdateParams: Schema.Codec<CodexSchema.V2ThreadSectionUpdateParams>;
  readonly ThreadSectionUpdateResponse: Schema.Codec<CodexSchema.V2ThreadSectionUpdateResponse>;
  readonly ThreadSetNameParams: Schema.Codec<CodexSchema.V2ThreadSetNameParams>;
  readonly ThreadSetNameResponse: Schema.Codec<CodexSchema.V2ThreadSetNameResponse>;
  readonly ThreadSettingsUpdatedNotification: Schema.Codec<CodexSchema.V2ThreadSettingsUpdatedNotification>;
  readonly ThreadShellCommandParams: Schema.Codec<CodexSchema.V2ThreadShellCommandParams>;
  readonly ThreadShellCommandResponse: Schema.Codec<CodexSchema.V2ThreadShellCommandResponse>;
  readonly ThreadStartedNotification: Schema.Codec<CodexSchema.V2ThreadStartedNotification>;
  readonly ThreadStartParams: Schema.Codec<CodexSchema.V2ThreadStartParams>;
  readonly ThreadStartResponse: Schema.Codec<CodexSchema.V2ThreadStartResponse>;
  readonly ThreadStatusChangedNotification: Schema.Codec<CodexSchema.V2ThreadStatusChangedNotification>;
  readonly ThreadTokenUsageUpdatedNotification: Schema.Codec<CodexSchema.V2ThreadTokenUsageUpdatedNotification>;
  readonly ThreadTurnsListParams: Schema.Codec<CodexSchema.V2ThreadTurnsListParams>;
  readonly ThreadTurnsListResponse: Schema.Codec<CodexSchema.V2ThreadTurnsListResponse>;
  readonly ThreadUnarchivedNotification: Schema.Codec<CodexSchema.V2ThreadUnarchivedNotification>;
  readonly ThreadUnarchiveParams: Schema.Codec<CodexSchema.V2ThreadUnarchiveParams>;
  readonly ThreadUnarchiveResponse: Schema.Codec<CodexSchema.V2ThreadUnarchiveResponse>;
  readonly ThreadUnsubscribeParams: Schema.Codec<CodexSchema.V2ThreadUnsubscribeParams>;
  readonly ThreadUnsubscribeResponse: Schema.Codec<CodexSchema.V2ThreadUnsubscribeResponse>;
  readonly TurnCompletedNotification: Schema.Codec<CodexSchema.V2TurnCompletedNotification>;
  readonly TurnDiffUpdatedNotification: Schema.Codec<CodexSchema.V2TurnDiffUpdatedNotification>;
  readonly TurnInterruptParams: Schema.Codec<CodexSchema.V2TurnInterruptParams>;
  readonly TurnInterruptResponse: Schema.Codec<CodexSchema.V2TurnInterruptResponse>;
  readonly TurnModerationMetadataNotification: Schema.Codec<CodexSchema.V2TurnModerationMetadataNotification>;
  readonly TurnPlanUpdatedNotification: Schema.Codec<CodexSchema.V2TurnPlanUpdatedNotification>;
  readonly TurnStartedNotification: Schema.Codec<CodexSchema.V2TurnStartedNotification>;
  readonly TurnStartParams: Schema.Codec<CodexSchema.V2TurnStartParams>;
  readonly TurnStartResponse: Schema.Codec<CodexSchema.V2TurnStartResponse>;
  readonly TurnSteerParams: Schema.Codec<CodexSchema.V2TurnSteerParams>;
  readonly TurnSteerResponse: Schema.Codec<CodexSchema.V2TurnSteerResponse>;
  readonly WarningNotification: Schema.Codec<CodexSchema.V2WarningNotification>;
  readonly WindowsSandboxReadinessResponse: Schema.Codec<CodexSchema.V2WindowsSandboxReadinessResponse>;
  readonly WindowsSandboxSetupCompletedNotification: Schema.Codec<CodexSchema.V2WindowsSandboxSetupCompletedNotification>;
  readonly WindowsSandboxSetupStartParams: Schema.Codec<CodexSchema.V2WindowsSandboxSetupStartParams>;
  readonly WindowsSandboxSetupStartResponse: Schema.Codec<CodexSchema.V2WindowsSandboxSetupStartResponse>;
  readonly WindowsWorldWritableWarningNotification: Schema.Codec<CodexSchema.V2WindowsWorldWritableWarningNotification>;
}

export const v2: V2Schemas = {
  AccountLoginCompletedNotification: CodexSchema.V2AccountLoginCompletedNotification,
  AccountRateLimitsUpdatedNotification: CodexSchema.V2AccountRateLimitsUpdatedNotification,
  AccountUpdatedNotification: CodexSchema.V2AccountUpdatedNotification,
  AgentMessageDeltaNotification: CodexSchema.V2AgentMessageDeltaNotification,
  AppListUpdatedNotification: CodexSchema.V2AppListUpdatedNotification,
  AppsInstalledParams: CodexSchema.V2AppsInstalledParams,
  AppsInstalledResponse: CodexSchema.V2AppsInstalledResponse,
  AppsListParams: CodexSchema.V2AppsListParams,
  AppsListResponse: CodexSchema.V2AppsListResponse,
  AppsReadParams: CodexSchema.V2AppsReadParams,
  AppsReadResponse: CodexSchema.V2AppsReadResponse,
  AuthRecoveryNotification: CodexSchema.V2AuthRecoveryNotification,
  CancelLoginAccountParams: CodexSchema.V2CancelLoginAccountParams,
  CancelLoginAccountResponse: CodexSchema.V2CancelLoginAccountResponse,
  CommandExecOutputDeltaNotification: CodexSchema.V2CommandExecOutputDeltaNotification,
  CommandExecParams: CodexSchema.V2CommandExecParams,
  CommandExecResizeParams: CodexSchema.V2CommandExecResizeParams,
  CommandExecResizeResponse: CodexSchema.V2CommandExecResizeResponse,
  CommandExecResponse: CodexSchema.V2CommandExecResponse,
  CommandExecTerminateParams: CodexSchema.V2CommandExecTerminateParams,
  CommandExecTerminateResponse: CodexSchema.V2CommandExecTerminateResponse,
  CommandExecutionOutputDeltaNotification: CodexSchema.V2CommandExecutionOutputDeltaNotification,
  CommandExecWriteParams: CodexSchema.V2CommandExecWriteParams,
  CommandExecWriteResponse: CodexSchema.V2CommandExecWriteResponse,
  ConfigBatchWriteParams: CodexSchema.V2ConfigBatchWriteParams,
  ConfigReadParams: CodexSchema.V2ConfigReadParams,
  ConfigReadResponse: CodexSchema.V2ConfigReadResponse,
  ConfigRequirementsReadResponse: CodexSchema.V2ConfigRequirementsReadResponse,
  ConfigValueWriteParams: CodexSchema.V2ConfigValueWriteParams,
  ConfigWarningNotification: CodexSchema.V2ConfigWarningNotification,
  ConfigWriteResponse: CodexSchema.V2ConfigWriteResponse,
  ConsumeAccountRateLimitResetCreditParams: CodexSchema.V2ConsumeAccountRateLimitResetCreditParams,
  ConsumeAccountRateLimitResetCreditResponse:
    CodexSchema.V2ConsumeAccountRateLimitResetCreditResponse,
  ContextCompactedNotification: CodexSchema.V2ContextCompactedNotification,
  DeprecationNoticeNotification: CodexSchema.V2DeprecationNoticeNotification,
  EnvironmentConnectionNotification: CodexSchema.V2EnvironmentConnectionNotification,
  ErrorNotification: CodexSchema.V2ErrorNotification,
  ExperimentalFeatureEnablementSetParams: CodexSchema.V2ExperimentalFeatureEnablementSetParams,
  ExperimentalFeatureEnablementSetResponse: CodexSchema.V2ExperimentalFeatureEnablementSetResponse,
  ExperimentalFeatureListParams: CodexSchema.V2ExperimentalFeatureListParams,
  ExperimentalFeatureListResponse: CodexSchema.V2ExperimentalFeatureListResponse,
  ExternalAgentConfigDetectParams: CodexSchema.V2ExternalAgentConfigDetectParams,
  ExternalAgentConfigDetectResponse: CodexSchema.V2ExternalAgentConfigDetectResponse,
  ExternalAgentConfigImportCompletedNotification:
    CodexSchema.V2ExternalAgentConfigImportCompletedNotification,
  ExternalAgentConfigImportHistoriesReadResponse:
    CodexSchema.V2ExternalAgentConfigImportHistoriesReadResponse,
  ExternalAgentConfigImportHistoryRecordParams:
    CodexSchema.V2ExternalAgentConfigImportHistoryRecordParams,
  ExternalAgentConfigImportHistoryRecordResponse:
    CodexSchema.V2ExternalAgentConfigImportHistoryRecordResponse,
  ExternalAgentConfigImportParams: CodexSchema.V2ExternalAgentConfigImportParams,
  ExternalAgentConfigImportProgressNotification:
    CodexSchema.V2ExternalAgentConfigImportProgressNotification,
  ExternalAgentConfigImportResponse: CodexSchema.V2ExternalAgentConfigImportResponse,
  FeedbackUploadParams: CodexSchema.V2FeedbackUploadParams,
  FeedbackUploadResponse: CodexSchema.V2FeedbackUploadResponse,
  FileChangeOutputDeltaNotification: CodexSchema.V2FileChangeOutputDeltaNotification,
  FileChangePatchUpdatedNotification: CodexSchema.V2FileChangePatchUpdatedNotification,
  FsChangedNotification: CodexSchema.V2FsChangedNotification,
  FsCopyParams: CodexSchema.V2FsCopyParams,
  FsCopyResponse: CodexSchema.V2FsCopyResponse,
  FsCreateDirectoryParams: CodexSchema.V2FsCreateDirectoryParams,
  FsCreateDirectoryResponse: CodexSchema.V2FsCreateDirectoryResponse,
  FsGetMetadataParams: CodexSchema.V2FsGetMetadataParams,
  FsGetMetadataResponse: CodexSchema.V2FsGetMetadataResponse,
  FsReadDirectoryParams: CodexSchema.V2FsReadDirectoryParams,
  FsReadDirectoryResponse: CodexSchema.V2FsReadDirectoryResponse,
  FsReadFileParams: CodexSchema.V2FsReadFileParams,
  FsReadFileResponse: CodexSchema.V2FsReadFileResponse,
  FsRemoveParams: CodexSchema.V2FsRemoveParams,
  FsRemoveResponse: CodexSchema.V2FsRemoveResponse,
  FsUnwatchParams: CodexSchema.V2FsUnwatchParams,
  FsUnwatchResponse: CodexSchema.V2FsUnwatchResponse,
  FsWatchParams: CodexSchema.V2FsWatchParams,
  FsWatchResponse: CodexSchema.V2FsWatchResponse,
  FsWriteFileParams: CodexSchema.V2FsWriteFileParams,
  FsWriteFileResponse: CodexSchema.V2FsWriteFileResponse,
  GatewayOAuthCancelResponse: CodexSchema.V2GatewayOAuthCancelResponse,
  GatewayOAuthChangedNotification: CodexSchema.V2GatewayOAuthChangedNotification,
  GatewayOAuthLoginResponse: CodexSchema.V2GatewayOAuthLoginResponse,
  GatewayOAuthReadResponse: CodexSchema.V2GatewayOAuthReadResponse,
  GetAccountParams: CodexSchema.V2GetAccountParams,
  GetAccountRateLimitsResponse: CodexSchema.V2GetAccountRateLimitsResponse,
  GetAccountResponse: CodexSchema.V2GetAccountResponse,
  GetAccountTokenUsageResponse: CodexSchema.V2GetAccountTokenUsageResponse,
  GetWorkspaceMessagesResponse: CodexSchema.V2GetWorkspaceMessagesResponse,
  GuardianWarningNotification: CodexSchema.V2GuardianWarningNotification,
  HookCompletedNotification: CodexSchema.V2HookCompletedNotification,
  HooksListParams: CodexSchema.V2HooksListParams,
  HooksListResponse: CodexSchema.V2HooksListResponse,
  HookStartedNotification: CodexSchema.V2HookStartedNotification,
  ItemCompletedNotification: CodexSchema.V2ItemCompletedNotification,
  ItemGuardianApprovalReviewCompletedNotification:
    CodexSchema.V2ItemGuardianApprovalReviewCompletedNotification,
  ItemGuardianApprovalReviewStartedNotification:
    CodexSchema.V2ItemGuardianApprovalReviewStartedNotification,
  ItemStartedNotification: CodexSchema.V2ItemStartedNotification,
  ListMcpServerStatusParams: CodexSchema.V2ListMcpServerStatusParams,
  ListMcpServerStatusResponse: CodexSchema.V2ListMcpServerStatusResponse,
  LoginAccountParams: CodexSchema.V2LoginAccountParams,
  LoginAccountResponse: CodexSchema.V2LoginAccountResponse,
  LogoutAccountResponse: CodexSchema.V2LogoutAccountResponse,
  MarketplaceAddParams: CodexSchema.V2MarketplaceAddParams,
  MarketplaceAddResponse: CodexSchema.V2MarketplaceAddResponse,
  MarketplaceRemoveParams: CodexSchema.V2MarketplaceRemoveParams,
  MarketplaceRemoveResponse: CodexSchema.V2MarketplaceRemoveResponse,
  MarketplaceUpgradeParams: CodexSchema.V2MarketplaceUpgradeParams,
  MarketplaceUpgradeResponse: CodexSchema.V2MarketplaceUpgradeResponse,
  McpResourceReadParams: CodexSchema.V2McpResourceReadParams,
  McpResourceReadResponse: CodexSchema.V2McpResourceReadResponse,
  McpServerEventStreamNotification: CodexSchema.V2McpServerEventStreamNotification,
  McpServerOauthLoginCompletedNotification: CodexSchema.V2McpServerOauthLoginCompletedNotification,
  McpServerOauthLoginParams: CodexSchema.V2McpServerOauthLoginParams,
  McpServerOauthLoginResponse: CodexSchema.V2McpServerOauthLoginResponse,
  McpServerRefreshResponse: CodexSchema.V2McpServerRefreshResponse,
  McpServerStatusUpdatedNotification: CodexSchema.V2McpServerStatusUpdatedNotification,
  McpServerToolCallParams: CodexSchema.V2McpServerToolCallParams,
  McpServerToolCallResponse: CodexSchema.V2McpServerToolCallResponse,
  McpToolCallProgressNotification: CodexSchema.V2McpToolCallProgressNotification,
  ModelListParams: CodexSchema.V2ModelListParams,
  ModelListResponse: CodexSchema.V2ModelListResponse,
  ModelProviderCapabilitiesReadParams: CodexSchema.V2ModelProviderCapabilitiesReadParams,
  ModelProviderCapabilitiesReadResponse: CodexSchema.V2ModelProviderCapabilitiesReadResponse,
  ModelReroutedNotification: CodexSchema.V2ModelReroutedNotification,
  ModelSafetyBufferingUpdatedNotification: CodexSchema.V2ModelSafetyBufferingUpdatedNotification,
  ModelVerificationNotification: CodexSchema.V2ModelVerificationNotification,
  NullableGetAccountRateLimitsParams: CodexSchema.V2NullableGetAccountRateLimitsParams,
  NullableGetAccountTokenUsageParams: CodexSchema.V2NullableGetAccountTokenUsageParams,
  PermissionProfileListParams: CodexSchema.V2PermissionProfileListParams,
  PermissionProfileListResponse: CodexSchema.V2PermissionProfileListResponse,
  PlanDeltaNotification: CodexSchema.V2PlanDeltaNotification,
  PluginInstalledParams: CodexSchema.V2PluginInstalledParams,
  PluginInstalledResponse: CodexSchema.V2PluginInstalledResponse,
  PluginInstallParams: CodexSchema.V2PluginInstallParams,
  PluginInstallResponse: CodexSchema.V2PluginInstallResponse,
  PluginListParams: CodexSchema.V2PluginListParams,
  PluginListResponse: CodexSchema.V2PluginListResponse,
  PluginReadParams: CodexSchema.V2PluginReadParams,
  PluginReadResponse: CodexSchema.V2PluginReadResponse,
  PluginReconcileParams: CodexSchema.V2PluginReconcileParams,
  PluginReconcileResponse: CodexSchema.V2PluginReconcileResponse,
  PluginShareCheckoutParams: CodexSchema.V2PluginShareCheckoutParams,
  PluginShareCheckoutResponse: CodexSchema.V2PluginShareCheckoutResponse,
  PluginShareDeleteParams: CodexSchema.V2PluginShareDeleteParams,
  PluginShareDeleteResponse: CodexSchema.V2PluginShareDeleteResponse,
  PluginShareListParams: CodexSchema.V2PluginShareListParams,
  PluginShareListResponse: CodexSchema.V2PluginShareListResponse,
  PluginShareSaveParams: CodexSchema.V2PluginShareSaveParams,
  PluginShareSaveResponse: CodexSchema.V2PluginShareSaveResponse,
  PluginShareUpdateTargetsParams: CodexSchema.V2PluginShareUpdateTargetsParams,
  PluginShareUpdateTargetsResponse: CodexSchema.V2PluginShareUpdateTargetsResponse,
  PluginSkillReadParams: CodexSchema.V2PluginSkillReadParams,
  PluginSkillReadResponse: CodexSchema.V2PluginSkillReadResponse,
  PluginUninstallParams: CodexSchema.V2PluginUninstallParams,
  PluginUninstallResponse: CodexSchema.V2PluginUninstallResponse,
  ProcessExitedNotification: CodexSchema.V2ProcessExitedNotification,
  ProcessOutputDeltaNotification: CodexSchema.V2ProcessOutputDeltaNotification,
  ProjectChangedNotification: CodexSchema.V2ProjectChangedNotification,
  RawResponseCompletedNotification: CodexSchema.V2RawResponseCompletedNotification,
  RawResponseItemCompletedNotification: CodexSchema.V2RawResponseItemCompletedNotification,
  ReasoningSummaryPartAddedNotification: CodexSchema.V2ReasoningSummaryPartAddedNotification,
  ReasoningSummaryTextDeltaNotification: CodexSchema.V2ReasoningSummaryTextDeltaNotification,
  ReasoningTextDeltaNotification: CodexSchema.V2ReasoningTextDeltaNotification,
  RemoteControlStatusChangedNotification: CodexSchema.V2RemoteControlStatusChangedNotification,
  ReviewStartParams: CodexSchema.V2ReviewStartParams,
  ReviewStartResponse: CodexSchema.V2ReviewStartResponse,
  SendAddCreditsNudgeEmailParams: CodexSchema.V2SendAddCreditsNudgeEmailParams,
  SendAddCreditsNudgeEmailResponse: CodexSchema.V2SendAddCreditsNudgeEmailResponse,
  ServerRequestResolvedNotification: CodexSchema.V2ServerRequestResolvedNotification,
  SkillsChangedNotification: CodexSchema.V2SkillsChangedNotification,
  SkillsConfigWriteParams: CodexSchema.V2SkillsConfigWriteParams,
  SkillsConfigWriteResponse: CodexSchema.V2SkillsConfigWriteResponse,
  SkillsExtraRootsSetParams: CodexSchema.V2SkillsExtraRootsSetParams,
  SkillsExtraRootsSetResponse: CodexSchema.V2SkillsExtraRootsSetResponse,
  SkillsListParams: CodexSchema.V2SkillsListParams,
  SkillsListResponse: CodexSchema.V2SkillsListResponse,
  StrictReviewRequiredNotification: CodexSchema.V2StrictReviewRequiredNotification,
  TerminalInteractionNotification: CodexSchema.V2TerminalInteractionNotification,
  ThreadApproveGuardianDeniedActionParams: CodexSchema.V2ThreadApproveGuardianDeniedActionParams,
  ThreadApproveGuardianDeniedActionResponse:
    CodexSchema.V2ThreadApproveGuardianDeniedActionResponse,
  ThreadArchivedNotification: CodexSchema.V2ThreadArchivedNotification,
  ThreadArchiveParams: CodexSchema.V2ThreadArchiveParams,
  ThreadArchiveResponse: CodexSchema.V2ThreadArchiveResponse,
  ThreadAttachmentAddParams: CodexSchema.V2ThreadAttachmentAddParams,
  ThreadAttachmentAddResponse: CodexSchema.V2ThreadAttachmentAddResponse,
  ThreadAttachmentListParams: CodexSchema.V2ThreadAttachmentListParams,
  ThreadAttachmentListResponse: CodexSchema.V2ThreadAttachmentListResponse,
  ThreadAttachmentRemoveParams: CodexSchema.V2ThreadAttachmentRemoveParams,
  ThreadAttachmentRemoveResponse: CodexSchema.V2ThreadAttachmentRemoveResponse,
  ThreadAttachmentUpdatedNotification: CodexSchema.V2ThreadAttachmentUpdatedNotification,
  ThreadClosedNotification: CodexSchema.V2ThreadClosedNotification,
  ThreadCompactStartParams: CodexSchema.V2ThreadCompactStartParams,
  ThreadCompactStartResponse: CodexSchema.V2ThreadCompactStartResponse,
  ThreadDeletedNotification: CodexSchema.V2ThreadDeletedNotification,
  ThreadDeleteParams: CodexSchema.V2ThreadDeleteParams,
  ThreadDeleteResponse: CodexSchema.V2ThreadDeleteResponse,
  ThreadForkParams: CodexSchema.V2ThreadForkParams,
  ThreadForkResponse: CodexSchema.V2ThreadForkResponse,
  ThreadGoalClearedNotification: CodexSchema.V2ThreadGoalClearedNotification,
  ThreadGoalClearParams: CodexSchema.V2ThreadGoalClearParams,
  ThreadGoalClearResponse: CodexSchema.V2ThreadGoalClearResponse,
  ThreadGoalGetParams: CodexSchema.V2ThreadGoalGetParams,
  ThreadGoalGetResponse: CodexSchema.V2ThreadGoalGetResponse,
  ThreadGoalSetParams: CodexSchema.V2ThreadGoalSetParams,
  ThreadGoalSetResponse: CodexSchema.V2ThreadGoalSetResponse,
  ThreadGoalUpdatedNotification: CodexSchema.V2ThreadGoalUpdatedNotification,
  ThreadInjectItemsParams: CodexSchema.V2ThreadInjectItemsParams,
  ThreadInjectItemsResponse: CodexSchema.V2ThreadInjectItemsResponse,
  ThreadItemsListParams: CodexSchema.V2ThreadItemsListParams,
  ThreadItemsListResponse: CodexSchema.V2ThreadItemsListResponse,
  ThreadListParams: CodexSchema.V2ThreadListParams,
  ThreadListResponse: CodexSchema.V2ThreadListResponse,
  ThreadLoadedListParams: CodexSchema.V2ThreadLoadedListParams,
  ThreadLoadedListResponse: CodexSchema.V2ThreadLoadedListResponse,
  ThreadMetadataUpdateParams: CodexSchema.V2ThreadMetadataUpdateParams,
  ThreadMetadataUpdateResponse: CodexSchema.V2ThreadMetadataUpdateResponse,
  ThreadNameUpdatedNotification: CodexSchema.V2ThreadNameUpdatedNotification,
  ThreadProjectUpdatedNotification: CodexSchema.V2ThreadProjectUpdatedNotification,
  ThreadQueueChangedNotification: CodexSchema.V2ThreadQueueChangedNotification,
  ThreadReadParams: CodexSchema.V2ThreadReadParams,
  ThreadReadResponse: CodexSchema.V2ThreadReadResponse,
  ThreadRealtimeClosedNotification: CodexSchema.V2ThreadRealtimeClosedNotification,
  ThreadRealtimeErrorNotification: CodexSchema.V2ThreadRealtimeErrorNotification,
  ThreadRealtimeItemAddedNotification: CodexSchema.V2ThreadRealtimeItemAddedNotification,
  ThreadRealtimeItemCompletedNotification: CodexSchema.V2ThreadRealtimeItemCompletedNotification,
  ThreadRealtimeItemStartedNotification: CodexSchema.V2ThreadRealtimeItemStartedNotification,
  ThreadRealtimeItemTranscriptDeltaNotification:
    CodexSchema.V2ThreadRealtimeItemTranscriptDeltaNotification,
  ThreadRealtimeOutputAudioDeltaNotification:
    CodexSchema.V2ThreadRealtimeOutputAudioDeltaNotification,
  ThreadRealtimeSdpNotification: CodexSchema.V2ThreadRealtimeSdpNotification,
  ThreadRealtimeStartedNotification: CodexSchema.V2ThreadRealtimeStartedNotification,
  ThreadRealtimeTranscriptDeltaNotification:
    CodexSchema.V2ThreadRealtimeTranscriptDeltaNotification,
  ThreadRealtimeTranscriptDoneNotification: CodexSchema.V2ThreadRealtimeTranscriptDoneNotification,
  ThreadResumeParams: CodexSchema.V2ThreadResumeParams,
  ThreadResumeResponse: CodexSchema.V2ThreadResumeResponse,
  ThreadRevertedNotification: CodexSchema.V2ThreadRevertedNotification,
  ThreadRevertParams: CodexSchema.V2ThreadRevertParams,
  ThreadRevertResponse: CodexSchema.V2ThreadRevertResponse,
  ThreadSectionCreateParams: CodexSchema.V2ThreadSectionCreateParams,
  ThreadSectionCreateResponse: CodexSchema.V2ThreadSectionCreateResponse,
  ThreadSectionDeleteParams: CodexSchema.V2ThreadSectionDeleteParams,
  ThreadSectionDeleteResponse: CodexSchema.V2ThreadSectionDeleteResponse,
  ThreadSectionListParams: CodexSchema.V2ThreadSectionListParams,
  ThreadSectionListResponse: CodexSchema.V2ThreadSectionListResponse,
  ThreadSectionMoveParams: CodexSchema.V2ThreadSectionMoveParams,
  ThreadSectionMoveResponse: CodexSchema.V2ThreadSectionMoveResponse,
  ThreadSectionUpdateParams: CodexSchema.V2ThreadSectionUpdateParams,
  ThreadSectionUpdateResponse: CodexSchema.V2ThreadSectionUpdateResponse,
  ThreadSetNameParams: CodexSchema.V2ThreadSetNameParams,
  ThreadSetNameResponse: CodexSchema.V2ThreadSetNameResponse,
  ThreadSettingsUpdatedNotification: CodexSchema.V2ThreadSettingsUpdatedNotification,
  ThreadShellCommandParams: CodexSchema.V2ThreadShellCommandParams,
  ThreadShellCommandResponse: CodexSchema.V2ThreadShellCommandResponse,
  ThreadStartedNotification: CodexSchema.V2ThreadStartedNotification,
  ThreadStartParams: CodexSchema.V2ThreadStartParams,
  ThreadStartResponse: CodexSchema.V2ThreadStartResponse,
  ThreadStatusChangedNotification: CodexSchema.V2ThreadStatusChangedNotification,
  ThreadTokenUsageUpdatedNotification: CodexSchema.V2ThreadTokenUsageUpdatedNotification,
  ThreadTurnsListParams: CodexSchema.V2ThreadTurnsListParams,
  ThreadTurnsListResponse: CodexSchema.V2ThreadTurnsListResponse,
  ThreadUnarchivedNotification: CodexSchema.V2ThreadUnarchivedNotification,
  ThreadUnarchiveParams: CodexSchema.V2ThreadUnarchiveParams,
  ThreadUnarchiveResponse: CodexSchema.V2ThreadUnarchiveResponse,
  ThreadUnsubscribeParams: CodexSchema.V2ThreadUnsubscribeParams,
  ThreadUnsubscribeResponse: CodexSchema.V2ThreadUnsubscribeResponse,
  TurnCompletedNotification: CodexSchema.V2TurnCompletedNotification,
  TurnDiffUpdatedNotification: CodexSchema.V2TurnDiffUpdatedNotification,
  TurnInterruptParams: CodexSchema.V2TurnInterruptParams,
  TurnInterruptResponse: CodexSchema.V2TurnInterruptResponse,
  TurnModerationMetadataNotification: CodexSchema.V2TurnModerationMetadataNotification,
  TurnPlanUpdatedNotification: CodexSchema.V2TurnPlanUpdatedNotification,
  TurnStartedNotification: CodexSchema.V2TurnStartedNotification,
  TurnStartParams: CodexSchema.V2TurnStartParams,
  TurnStartResponse: CodexSchema.V2TurnStartResponse,
  TurnSteerParams: CodexSchema.V2TurnSteerParams,
  TurnSteerResponse: CodexSchema.V2TurnSteerResponse,
  WarningNotification: CodexSchema.V2WarningNotification,
  WindowsSandboxReadinessResponse: CodexSchema.V2WindowsSandboxReadinessResponse,
  WindowsSandboxSetupCompletedNotification: CodexSchema.V2WindowsSandboxSetupCompletedNotification,
  WindowsSandboxSetupStartParams: CodexSchema.V2WindowsSandboxSetupStartParams,
  WindowsSandboxSetupStartResponse: CodexSchema.V2WindowsSandboxSetupStartResponse,
  WindowsWorldWritableWarningNotification: CodexSchema.V2WindowsWorldWritableWarningNotification,
};
