import styles from './styles/HomePage.module.css';
import CategoryList from '../../widgets/category-list';
import ProvisionCardList from '../../widgets/provision-list-home/ProvisionCardList';
import { Search, Funnel  } from 'lucide-react';
import { AccountGreet } from '../../entities/account';

function HomePage() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <AccountGreet />
                <form
                    role="search"
                    className={styles.search}
                    onSubmit={(e) => e.preventDefault()}
                >
                    <Search className={styles.searchIcon} width={18} height={18} aria-hidden="true" />
                    <input
                        id="service-search"
                        type="search"
                        placeholder="Ищите по сервису..."
                        className={styles.searchInput}
                    />
                    <button
                        type="button"
                        className={styles.filterButton}
                        aria-label="Open filters"
                    >
                        <Funnel size={19} aria-hidden="true" />
                    </button>
                </form>
            </header>

            <main className={styles.main}>
                <section aria-label="Categories">
                    <CategoryList />
                </section>
                <section aria-label="Services">
                    <ProvisionCardList />
                </section>
            </main>
        </div>
    )
}

export default HomePage
