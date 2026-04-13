export function runMetadata() {
    return <TMetadata>(metadata: TMetadata) => {
        return { metadata }
    }
}