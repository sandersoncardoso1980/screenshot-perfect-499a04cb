import { queryOptions } from '@tanstack/react-query';
import { getMarketplace } from './marketplace.functions';
export const marketplaceQuery=queryOptions({queryKey:['marketplace'],queryFn:()=>getMarketplace(),staleTime:60000});
