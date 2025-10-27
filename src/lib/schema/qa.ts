export function qaJsonLd(question: string, answer: string) {

    return {
        '@Context':'https://schema.org',
        '@type':'QAPage',
        mainEntity: {
            '@type':'Question',
            name: question,
            acceptedAnswer: {'@type': 'Answer', text: answer},
        },
    };

}