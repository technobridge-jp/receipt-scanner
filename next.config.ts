import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // exceljs が依存する unzipper は @aws-sdk/client-s3 を任意で require するため、バンドルせず外部扱いにする
  serverExternalPackages: ["exceljs"],
  // /api/export-keihicho が読み込む経費帳テンプレート(xlsx)をVercelの
  // サーバーレス関数バンドルに含める（fsで直接読むファイルは自動検出されないため明示指定）
  outputFileTracingIncludes: {
    "/api/export-keihicho/route": ["./templates/**"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Cache-Control", value: "no-store, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;
