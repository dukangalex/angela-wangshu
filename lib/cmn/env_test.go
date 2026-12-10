package cmn

import "testing"

func TestGetenvFirstPrefersNewName(t *testing.T) {
	t.Setenv("WANGSHU_PORT", "3005")
	t.Setenv("ANGE_PORT", "9999")
	if got := GetenvFirst("WANGSHU_PORT", "ANGE_PORT"); got != "3005" {
		t.Fatalf("expected new name to win, got %q", got)
	}
}

func TestGetenvFirstFallsBackToLegacyName(t *testing.T) {
	t.Setenv("ANGE_PORT", "9999")
	if got := GetenvFirst("WANGSHU_PORT", "ANGE_PORT"); got != "9999" {
		t.Fatalf("expected legacy fallback, got %q", got)
	}
}
