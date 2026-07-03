type InfiniteQueryResult = {
  fetchNextPage: () => void;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  isPending: boolean;
};

export type InfiniteScroll = {
  hasMore: boolean;
  isLoading: boolean;
  loadMore: () => void;
};

const toInfiniteScroll = (query: InfiniteQueryResult): InfiniteScroll => ({
  hasMore: query.hasNextPage,
  isLoading: query.isFetchingNextPage || query.isPending,
  loadMore: query.fetchNextPage,
});

export default toInfiniteScroll;
