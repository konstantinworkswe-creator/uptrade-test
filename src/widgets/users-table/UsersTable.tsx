import { useState, useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pagination, Table, TextInput } from '../../shared/ui';
import { useUsersSearch } from '../../entities/user/model';
import { useNotifications } from '../../shared/hooks/useCustomNotifications';
import { type User } from '../../entities/user/types';
import { type AppError } from '../../shared/types/errors';
import { PAGINATION, UI_CONFIG } from '../../shared/config';
import styles from './UsersTable.module.css';

export const UsersTable = () => {
  const [currentPage, setCurrentPage] = useState<number>(PAGINATION.DEFAULT_PAGE);
  const [searchQuery, setSearchQuery] = useState('');
  const { users, isLoading, totalPages, isError, error } = useUsersSearch(currentPage, searchQuery);
  const { showError } = useNotifications();
  const navigate = useNavigate();
  const lastShownErrorRef = useRef<string | null>(null);

  useEffect(() => {
    if (isError && error) {
      const appError = error as AppError;
      const errorMessage = appError?.message || 'Произошла ошибка при загрузке пользователей';
      const errorKey = `${currentPage}-${searchQuery}-${errorMessage}`;
      
      if (lastShownErrorRef.current !== errorKey) {
        lastShownErrorRef.current = errorKey;
        showError(errorMessage);
      }
    } else if (!isError) {
      lastShownErrorRef.current = null;
    }
  }, [isError, error, showError, currentPage, searchQuery]);

  const handleRowClick = useCallback((userId: number) => {
    navigate(`/users/${userId}`);
  }, [navigate]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchQuery(value);
    if (currentPage !== PAGINATION.DEFAULT_PAGE) {
      setCurrentPage(PAGINATION.DEFAULT_PAGE);
    }
  }, [currentPage]);


  return (
    <div>
      <div className={styles.searchContainer}>
        <TextInput
          placeholder="Поиск по имени или email..."
          value={searchQuery}
          onChange={handleSearchChange}
          preserveFocus={true}
          className={styles.searchInput}
        />
        {isLoading && users.length === 0 && (
          <div className={styles.loadingIndicator}>
            <div className={styles.spinner}></div>
            Загрузка...
          </div>
        )}
      </div>
      
      <Table 
        variant="fixed" 
        responsive={true}
        className={styles.usersTable}
      >
        <Table.Thead>
          <Table.Tr>
            <Table.Th>ID</Table.Th>
            <Table.Th>Имя</Table.Th>
            <Table.Th>Фамилия</Table.Th>
            <Table.Th>Email</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {isError ? (
            <Table.Tr>
              <Table.Td colSpan={UI_CONFIG.TABLE_COLUMNS} className={styles.errorCell}>
                <div className={styles.errorMessage}>
                  <div className={styles.errorIcon}>Err</div>
                  <div>
                    <div className={styles.errorTitle}>Ошибка загрузки данных</div>
                    <div className={styles.errorDescription}>
                      {error?.message || 'Произошла ошибка при загрузке пользователей'}
                    </div>
                  </div>
                </div>
              </Table.Td>
            </Table.Tr>
          ) : (
            users.map((user: User) => (
              <Table.Tr 
                key={user.id}
                onClick={() => handleRowClick(user.id)}
              >
                <Table.Td className={Table.styles.textCenter}>{user.id}</Table.Td>
                <Table.Td className={Table.styles.textEllipsis}>{user.first_name}</Table.Td>
                <Table.Td className={Table.styles.textEllipsis}>{user.last_name}</Table.Td>
                <Table.Td className={Table.styles.textEllipsis}>{user.email}</Table.Td>
              </Table.Tr>
            ))
          )}
        </Table.Tbody>
      </Table>
        
      {users.length > 0 && (
        <div className={styles.paginationContainer}>
          <Pagination
            total={Math.max(1, totalPages)}
            value={currentPage}
            onChange={handlePageChange}
            size="sm"
            withEdges={false}
            siblings={UI_CONFIG.PAGINATION.SIBLINGS}
            boundaries={UI_CONFIG.PAGINATION.BOUNDARIES}
          />
        </div>
      )}
    </div>
  );
};
