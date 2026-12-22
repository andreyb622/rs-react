import { useNavigation, useSearchParams } from 'react-router';
import type { PageInfo } from '../types';

interface PaginationProps {
  info: PageInfo;
}

export default function Pagination({ info }: PaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigation = useNavigation();

  const currentPage = Number(searchParams.get('page')) || 1;
  const isLoading = navigation.state === 'loading';

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      prev.set('page', String(newPage));
      return prev;
    });
  };

  if (info.pages <= 1) {
    return null;
  }

  return (
    <div className="pagination">
      <button
        className="btn"
        disabled={!info.prev || isLoading}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        Back
      </button>

      <span>
        Page {currentPage} from {info.pages}
      </span>

      <button
        className="btn"
        disabled={!info.next || isLoading}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}
