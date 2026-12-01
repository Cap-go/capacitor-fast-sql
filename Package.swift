// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "CapgoCapacitorFastSql",
    platforms: [.iOS(.v16)],
    products: [
        .library(
            name: "CapgoCapacitorFastSql",
            targets: ["CapgoCapacitorFastSqlPlugin"])
    ],
    dependencies: [
        .package(url: "https://github.com/ionic-team/capacitor.git", from: "9.0.0"),
        .package(url: "https://github.com/Building42/Telegraph.git", from: "0.30.0")
    ],
    targets: [
        .target(
            name: "CapgoCapacitorFastSqlPlugin",
            dependencies: [
                .product(name: "Capacitor", package: "capacitor"),
                .product(name: "Telegraph", package: "Telegraph")
            ],
            path: "ios/Sources/CapgoCapacitorFastSqlPlugin"),
        .testTarget(
            name: "CapgoCapacitorFastSqlPluginTests",
            dependencies: ["CapgoCapacitorFastSqlPlugin"],
            path: "ios/Tests/CapgoCapacitorFastSqlPluginTests",
            resources: [.copy("Fixtures")])
    ]
)
