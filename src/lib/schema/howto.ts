export type HowToStep = {name: string; text: string};

export function HowToJsonLd(name: string, description: string, steps: HowToStep[]){

    return {
        '@Context': 'https://schema.org',
        '@type':'HowTo',
        name,
        description,
        step: steps.map((s, i) => ({
            '@type':'HowToStep',
            position: i + 1,
            name: s.name,
            itemListElement: [{'@type':'HowToDirection', text: s.text}],
        
        })),
    };
}