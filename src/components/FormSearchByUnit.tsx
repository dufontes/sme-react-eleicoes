import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './ui/form'
import { Button } from './ui/button'
import { Check, ChevronsUpDown, Search } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './ui/command'
import { cn } from '@/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'
import { PhaseType, UnitType } from '@/types'
import { use } from 'react'
import { fetchData } from '@/api'

const formSchema = z.object({
  unit: z
    .string({ required_error: 'Selecione uma escola.' })
    .nonempty('Campo obrigatório'),
  phase: z
    .string({ required_error: 'Selecione uma fase de ensino.' })
    .nonempty('Campo obrigatório'),
})

interface FormSearchByUnitProps {
  handleSubmit: (values:z.infer<typeof formSchema>) => void
}
export const FormSearchByUnit = ({handleSubmit}:FormSearchByUnitProps) => {
  const units: UnitType[] = use(fetchData('/unidades'))
  const phases: PhaseType[] = use(fetchData('/fases'))


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    handleSubmit(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="unit"
          render={({ field }) => (
            <FormItem className="grid grid-cols-3">
              <FormLabel>Escola/setor</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        'w-full col-span-2 justify-between overflow-hidden',
                        !field.value && 'text-muted-foreground',
                      )}
                    >
                      {field.value
                        ? units.find((unit) => unit.id.toString() === field.value)
                          ?.name
                        : '-- selecione --'}
                      <ChevronsUpDown className="opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-full p-0">
                  <Command
                    filter={(value, search, keywords) => {
                      const extendValue = value + ' ' + keywords?.join(' ')
                      if (extendValue.toLowerCase().includes(search.toLowerCase())) return 1
                      return 0
                    }}
                  >
                    <CommandInput
                      placeholder="Pesquisar escola..."
                      className="h-9"
                    />
                    <CommandList>
                      <CommandEmpty>Nenhuma escola encontrada.</CommandEmpty>
                      <CommandGroup>
                        {units.sort((a, b) => a.name > b.name ? 1 : -1).map((unit) => (
                          <CommandItem
                            keywords={[unit.name, unit.sector]}
                            value={unit.id.toString()}
                            key={unit.id}
                            onSelect={() => {
                              form.setValue('unit', unit.id.toString())
                            }}
                          >
                            {unit.name} - {unit.sector}
                            <Check
                              className={cn(
                                'ml-auto',
                                unit.id.toString() === field.value
                                  ? 'opacity-100'
                                  : 'opacity-0',
                              )}
                            />
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage className="col-start-2 col-span-2" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phase"
          render={({ field }) => (
            <FormItem className="grid grid-cols-3">
              <FormLabel>Fase de ensino</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full col-span-2">
                    <SelectValue placeholder="-- selecione --" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {phases.map((i) => (
                    <SelectItem key={i.id} value={i.id.toString()}>
                      {i.name} - {i.description}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="col-start-2 col-span-2" />
            </FormItem>
          )}
        />

        <Button className="bg-sky-700" variant={'default'} type="submit">
          <Search /> Pesquisar
        </Button>
      </form>
    </Form>
  )
}
