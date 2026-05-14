import React, { useCallback, useDeferredValue, useState } from "react";
import SearchItem from "./searchItem";
import { useTranslation } from "react-i18next";
import { Search as SearchIcon } from "lucide-react";
import { useSearchProductQuery } from "../../../state/server/product";
import Loading from "../../atoms/loading";
import CircleButton from "../../atoms/buttons/circleButton";
import useConvertCurrency from "../../../hooks/useConvertCurrency";
import Label from "../../atoms/label";
import search from "../../../data/search.json";
import SearchFilterSelect from "./searchFilterSelect";

const Search = () => {
  const { t } = useTranslation();

  const { convertCurrency } = useConvertCurrency();

  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const [filter, setFilter] = useState(search.filter[0]);

  const { data: searchResults, isSuccess: searchResultsSuccess, isError: searchResultsError, isLoading: searchResultsLoading, error: searchResultsErrorMessage } = useSearchProductQuery({ searchString: deferredSearchQuery, filter: filter });

  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const toggleSearchResult = () => setSearchDropdownOpen(!searchDropdownOpen);

  const openDropDown = () => {
    setSearchDropdownOpen(true);
  };

  const closeDropDown = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setSearchDropdownOpen(false);
    }
  };

  const typeSearchQuery = (e) => {
    setSearchQuery(e.currentTarget.value);
  };

  const onChangeFilter = useCallback((selectedFilter) => {
    setFilter(selectedFilter);
  }, []);

  return (
    <section onBlur={closeDropDown} className="flex flex-wrap items-center gap-3 min-[1100px]:flex-nowrap">
      <section className="animate-faster relative top-0 flex flex-col items-center max-sm:w-full">
        <input type="search" placeholder={t(`nav.searchBar.placeholder`)} onChange={typeSearchQuery} onFocus={openDropDown} value={searchQuery} className="bg-bg text-primary-text placeholder:text-muted-text h-9 w-full rounded-2xl px-4 hover:shadow-none! sm:w-100 lg:w-70 xl:w-100" />
        {searchDropdownOpen && (
          <ul className="bg-primary-opacity absolute top-[35px] z-1100 mt-2 w-[95%] rounded-2xl min-[1100px]:max-xl:w-70">
            {searchResultsLoading && <Loading />}
            {searchResultsError && <Label title={t(`label.error`)} message={searchResultsErrorMessage} className={"bg-error"} />}
            {
              searchResultsSuccess && searchResults ?
              (
                Object.keys(searchResults).map((id) => {
                  const result = searchResults[id];
                  const { amount, currency } = convertCurrency(result.price);
                  const resultLowerName= result["name"].toLowerCase();
                  return <SearchItem key={ id } data={{ ...result, id, price: amount }}  currency={currency} path={{ to: `/store/${resultLowerName}/${id}/details`, state: { product: { id, data: result } } }} />;
                })
              )
                :
              (
                <>
                  <SearchFilter filter={filter} />
                  <EmptyResult />
                </>
              )
            }
          </ul>
        )}
      </section>

      <CircleButton onClick={() => toggleSearchResult()} className="navBarSearchButton" aria-label="search">
        <SearchIcon size={18} strokeWidth={3} />
      </CircleButton>

      <SearchFilterSelect filterList={search.filter} onChangeFilter={onChangeFilter} />
    </section>
  );
};

export default Search;


function SearchFilter({ filter }) {
  const { t } = useTranslation();
  return (
    <li className="navBarSearchState">
      <span>{t(`nav.searchBar.filter.title`) + t(`nav.searchBar.filter.methods.${filter}`)}</span>
    </li>
  );
}

function EmptyResult() {
  const { t } = useTranslation();
  return (
    <li className="navBarSearchState">
      <span>{t(`nav.searchBar.msgs.empty`)}</span>
    </li>
  );
}