export function interpretAIResult(aiResult) {
  if (aiResult.decision !== "ACCEPTED") {
    return {
      success: false,
      message: aiResult.reason || "Cheer not accepted",
      violations: aiResult.violations || [],
    };
  }

  if (!aiResult.has_cheer) {
    return {
      success: false,
      message: "No cheer detected in media",
    };
  }

  return {
    success: true,
    cheerType: aiResult.cheer_type,
    transcript: aiResult.transcript,
    reason: aiResult.reason,
  };
}
