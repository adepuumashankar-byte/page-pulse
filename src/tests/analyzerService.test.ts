import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";
import {
  analyzeWebsiteUrl,
  AnalyzerCustomError,
} from "../server/services/analyzerService";

vi.mock("axios");

const mockedAxios = vi.mocked(axios);

describe("Page Pulse Analyzer", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should analyze a valid HTML page (Happy Path)", async () => {
    mockedAxios.get.mockResolvedValue({
      status: 200,
      headers: {
        "content-type": "text/html",
      },
      data: `
        <html>
          <head>
            <title>Test Website</title>
            <meta name="description" content="This is a sample website description used for testing purposes.">
          </head>
          <body>
            <h1>Welcome</h1>
            <img src="a.jpg">
            <img src="b.jpg" alt="Logo">
            <p>${"hello ".repeat(120)}</p>
          </body>
        </html>
      `,
    });

    const result = await analyzeWebsiteUrl("https://example.com");

    expect(result.status).toBe(200);
    expect(result.title).toBe("Test Website");
    expect(result.h1Count).toBe(1);
    expect(result.imagesWithoutAlt).toBe(1);
    expect(result.wordCount).toBeGreaterThan(100);
  });

  it("should throw error for invalid domain", async () => {
    mockedAxios.get.mockRejectedValue({
      code: "ENOTFOUND",
      message: "DNS lookup failed",
    });

    await expect(
      analyzeWebsiteUrl("https://invalid-url.com")
    ).rejects.toBeInstanceOf(AnalyzerCustomError);
  });

  it("should reject non-html responses", async () => {
    mockedAxios.get.mockResolvedValue({
      status: 200,
      headers: {
        "content-type": "application/json",
      },
      data: '{"success":true}',
    });

    await expect(
      analyzeWebsiteUrl("https://example.com/api")
    ).rejects.toBeInstanceOf(AnalyzerCustomError);
  });
});