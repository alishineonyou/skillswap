import { useEffect, useState } from 'react';
import { Checkbox, Button } from '@/shared/ui';
import { CheckboxGroup } from '@/shared/ui/CheckboxGroup';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { initializeCities, selectCities } from '@/features/cities/slice';
import { toggleCityFilter } from '@/features/filters/slice';
import type { City } from '@/entities/city/types';
import chevronDownIcon from '@/assets/chevron-down.svg';
import styles from './CityFilter.module.css';

const VISIBLE_CITIES_COUNT = 5;

export const CityFilter = () => {
  const dispatch = useAppDispatch();
  const cities = useAppSelector(selectCities);
  const selectedCityIds = useAppSelector((state) => state.filters?.selectedCityIds ?? []);
  const [showAllCities, setShowAllCities] = useState(false);

  // Инициализируем города при монтировании компонента
  useEffect(() => {
    dispatch(initializeCities());
  }, [dispatch]);

  // Сбрасываем состояние "показать все", если городов стало меньше лимита
  useEffect(() => {
    if (cities.length <= VISIBLE_CITIES_COUNT) {
      setShowAllCities(false);
    }
  }, [cities.length]);

  const initialCities = cities.slice(0, VISIBLE_CITIES_COUNT);
  const extraCities = cities.slice(VISIBLE_CITIES_COUNT);

  const handleCityToggle = (cityId: number) => {
    dispatch(toggleCityFilter(cityId));
  };

  const renderCityRow = (city: City) => (
    <div key={city.id} className={styles.cityRow}>
      <Checkbox
        name={`city-${city.id}`}
        value={String(city.id)}
        checked={selectedCityIds.includes(city.id)}
        onChange={() => handleCityToggle(city.id)}
      >
        {city.name}
      </Checkbox>
    </div>
  );

  return (
    <div className={styles.container}>
      <CheckboxGroup
        name="cities"
        label="Город"
        value={selectedCityIds.map(String)}
        onChange={() => {}} // Управление через Redux, onChange не используется
        orientation="vertical"
      >
        {initialCities.map(renderCityRow)}
        
        {extraCities.length > 0 && (
          <div
            className={`${styles.extraCitiesWrapper} ${showAllCities ? styles.expanded : ''}`}
          >
            <div className={styles.extraCitiesInner}>
              {extraCities.map(renderCityRow)}
            </div>
          </div>
        )}
      </CheckboxGroup>

      {cities.length > VISIBLE_CITIES_COUNT && (
        <Button
          variant="text"
          size="medium"
          className={styles.showAllButton}
          onClick={() => setShowAllCities(!showAllCities)}
          endIcon={
            <img
              src={chevronDownIcon}
              alt=""
              className={`${styles.showAllChevron} ${showAllCities ? styles.showAllChevronExpanded : ''}`}
              aria-hidden="true"
            />
          }
        >
          <span className={styles.showAllButtonText}>
            {showAllCities ? 'Свернуть' : 'Все города'}
          </span>
        </Button>
      )}
    </div>
  );
};