/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQueryStates } from 'nuqs';

interface Queries {
    parser: Record<string, any>;
    config: Record<string, any>;
}

export const useQueries = ({ parser, config }: Queries) => {
    const [queries, setQueries] = useQueryStates(parser, config);
    const handleChangeQueries = (query: Record<string, any>) => {
        setQueries({ ...queries, ...query });
    };

    return {
        queries,
        handleChangeQueries,
    };
};
