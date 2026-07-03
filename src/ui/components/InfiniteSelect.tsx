import {
  CheckIcon,
  Combobox,
  Group,
  InputBase,
  Loader,
  ScrollArea,
  useCombobox,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { useEffect, useEffectEvent, useState } from "react";

type SelectOption = {
  label: string;
  value: string;
};

type InfiniteScroll = {
  hasMore: boolean;
  isLoading: boolean;
  loadMore: () => void;
};

type InfiniteSelectProps = {
  clearable?: boolean;
  data: SelectOption[];
  debounceMs?: number;
  description?: string;
  error?: string;
  label?: string;
  leftSection?: React.ReactNode;
  nothingFoundMessage?: string;
  onChange: (value: string | null) => void;
  onSearchChange?: (search: string) => void;
  infiniteScroll?: InfiniteScroll;
  placeholder?: string;
  required?: boolean;
  searchable?: boolean;
  styles?: Record<string, unknown> | undefined;
  value?: string | null;
};

const findOptionByValue = (
  data: SelectOption[],
  value: string | null | undefined
) => data.find((item) => item.value === value);

const InfiniteSelect = ({
  clearable,
  data,
  debounceMs = 400,
  description,
  error,
  label,
  leftSection,
  nothingFoundMessage = "Nenhum resultado encontrado",
  onChange,
  onSearchChange,
  infiniteScroll,
  placeholder = "(Selecione uma opção)",
  required,
  searchable = true,
  styles,
  value,
}: InfiniteSelectProps) => {
  const [search, setSearch] = useState("");

  const [selectedLabel, setSelectedLabel] = useState(
    () => findOptionByValue(data, value)?.label ?? ""
  );

  const [debouncedSearch] = useDebouncedValue(
    search,
    debounceMs
  );

  const combobox = useCombobox({
    onDropdownClose: () => {
      combobox.resetSelectedOption();
      setSearch("");
      onSearchChange?.("");
    },
  });

  const notifySearchChange = useEffectEvent(
    (search: string) => {
      onSearchChange?.(search);
    }
  );

  useEffect(() => {
    notifySearchChange(debouncedSearch);
  }, [debouncedSearch]);

  useEffect(() => {
    const found = findOptionByValue(data, value);
    if (found) setSelectedLabel(found.label);
    if (!value) setSelectedLabel("");
  }, [value, data]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!searchable) return;
    setSearch(e.currentTarget.value);
    combobox.openDropdown();
    combobox.updateSelectedOptionIndex();
  };

  const handleLoadMore = () => {
    if (infiniteScroll?.hasMore && !infiniteScroll?.isLoading)
      infiniteScroll?.loadMore();
  };

  const handleOpen = () => {
    combobox.openDropdown();
    onSearchChange?.("");
  };

  const handleOptionSubmit = (val: string) => {
    const isReselection = val === value;
    const selectedOption = findOptionByValue(data, val);

    if (isReselection && clearable) {
      onChange(null);
    } else if (!isReselection && selectedOption) {
      setSelectedLabel(selectedOption.label);
      onChange(val);
    }

    combobox.closeDropdown();
  };

  const options = data.map((item) => (
    <Combobox.Option
      value={item.value}
      key={item.value}
    >
      <Group gap="xs">
        {item.value === value && <CheckIcon size={12} />}
        {item.label}
      </Group>
    </Combobox.Option>
  ));

  return (
    <Combobox
      store={combobox}
      onOptionSubmit={handleOptionSubmit}
    >
      <Combobox.Target>
        <InputBase
          label={label}
          description={description}
          placeholder={placeholder}
          error={error}
          leftSection={leftSection}
          {...(required !== undefined && { required })}
          {...(styles && { styles })}
          rightSection={
            infiniteScroll?.isLoading
              ? <Loader size={16} />
              : <Combobox.Chevron />
          }
          rightSectionPointerEvents={
            clearable && value
              ? "all"
              : "none"
          }
          pointer={!searchable}
          value={
            searchable && combobox.dropdownOpened
              ? search
              : selectedLabel
          }
          onChange={handleInputChange}
          onClick={handleOpen}
          onFocus={handleOpen}
        />
      </Combobox.Target>

      <Combobox.Dropdown>
        <Combobox.Options>
          <ScrollArea.Autosize
            mah={200}
            type="scroll"
            onBottomReached={handleLoadMore}
          >
            {options.length === 0 && !infiniteScroll?.isLoading
              ? <Combobox.Empty>
                  {nothingFoundMessage}
                </Combobox.Empty>
              : options}
            {infiniteScroll?.isLoading && (
              <Combobox.Empty>
                Carregando...
              </Combobox.Empty>
            )}
          </ScrollArea.Autosize>
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default InfiniteSelect;
