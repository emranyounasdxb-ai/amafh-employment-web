import { MagnifyingGlass, MapPin } from "@phosphor-icons/react/dist/ssr";
import { emirates } from "@/lib/catalogue";
import { ThemedSelect } from "./themed-select";
export function Search({ q = "", emirate = "" }: { q?: string; emirate?: string }) {
  return (
    <form action="/jobs" className="job-search" aria-label="Search vacancies">
      <div className="search-field">
        <MagnifyingGlass size={24} aria-hidden="true" />
        <label>
          What role are you looking for?
          <input
            name="q"
            defaultValue={q}
            maxLength={100}
            placeholder="Job title or keyword"
            autoComplete="off"
          />
        </label>
      </div>
      <div className="search-field">
        <MapPin size={24} aria-hidden="true" />
        <label htmlFor="search-location">
          Where would you like to work?
          <ThemedSelect
            key={emirate}
            id="search-location"
            name="emirate"
            label="Where would you like to work?"
            defaultValue={emirate}
            placeholder="All UAE locations"
            options={emirates.map((e) => ({ value: e, label: e }))}
          />
        </label>
      </div>
      <button className="button" type="submit">
        Find jobs
      </button>
    </form>
  );
}
