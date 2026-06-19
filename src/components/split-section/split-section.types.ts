export interface SplitSectionProps {
  open: boolean
  onToggle: () => void
  people: string
  onPeopleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onPeopleBlur: () => void
  tipPerPerson: string
  totalPerPerson: string
}
