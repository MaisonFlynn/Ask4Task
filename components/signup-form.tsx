'use client';

import { cn } from 'cn';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from '@/components/ui/field';
import { GalleryVerticalEndIcon, MapPin, MailIcon } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from '@/components/ui/combobox';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group';
import { useState } from 'react';
import { Spinner } from '@/components/ui/spinner';

const cities = [
  {
    value: 'Alberta',
    items: [
      'Airdrie',
      'Beaumont',
      'Brooks',
      'Calgary',
      'Camrose',
      'Chestermere',
      'Cold Lake',
      'Edmonton',
      'Fort Saskatchewan',
      'Grande Prairie',
      'Lacombe',
      'Leduc',
      'Lethbridge',
      'Lloydminster',
      'Medicine Hat',
      'Red Deer',
      'Spruce Grove',
      'St. Albert',
      'Wetaskiwin',
    ],
  },
  {
    value: 'British Columbia',
    items: [
      'Abbotsford',
      'Armstrong',
      'Burnaby',
      'Campbell River',
      'Castlegar',
      'Chilliwack',
      'Colwood',
      'Coquitlam',
      'Courtenay',
      'Cranbrook',
      'Dawson Creek',
      'Delta',
      'Duncan',
      'Enderby',
      'Fernie',
      'Fort St. John',
      'Grand Forks',
      'Greenwood',
      'Kamloops',
      'Kelowna',
      'Kimberley',
      'Langford',
      'Langley',
      'Maple Ridge',
      'Merritt',
      'Mission',
      'Nanaimo',
      'Nelson',
      'New Westminster',
      'North Vancouver',
      'Parksville',
      'Penticton',
      'Pitt Meadows',
      'Port Alberni',
      'Port Coquitlam',
      'Port Moody',
      'Powell River',
      'Prince George',
      'Prince Rupert',
      'Quesnel',
      'Revelstoke',
      'Richmond',
      'Rossland',
      'Salmon Arm',
      'Surrey',
      'Terrace',
      'Trail',
      'Vancouver',
      'Vernon',
      'Victoria',
      'West Kelowna',
      'White Rock',
      'Williams Lake',
    ],
  },
  {
    value: 'Manitoba',
    items: [
      'Brandon',
      'Dauphin',
      'Flin Flon',
      'Morden',
      'Portage la Prairie',
      'Selkirk',
      'Steinbach',
      'Thompson',
      'Winkler',
      'Winnipeg',
    ],
  },
  {
    value: 'New Brunswick',
    items: [
      'Bathurst',
      'Campbellton',
      'Dieppe',
      'Edmundston',
      'Fredericton',
      'Miramichi',
      'Moncton',
      'Saint John',
    ],
  },
  {
    value: 'Newfoundland and Labrador',
    items: ['Corner Brook', 'Mount Pearl', "St. John's"],
  },
  {
    value: 'Northwest Territories',
    items: ['Yellowknife'],
  },
  {
    value: 'Nova Scotia',
    items: ['Halifax', 'Sydney', 'Dartmouth'],
  },
  {
    value: 'Nunavut',
    items: ['Iqaluit'],
  },
  {
    value: 'Ontario',
    items: [
      'Barrie',
      'Belleville',
      'Brampton',
      'Brant',
      'Brantford',
      'Brockville',
      'Burlington',
      'Cambridge',
      'Clarence-Rockland',
      'Cornwall',
      'Dryden',
      'Elliot Lake',
      'Greater Sudbury',
      'Guelph',
      'Haldimand County',
      'Hamilton',
      'Kawartha Lakes',
      'Kenora',
      'Kingston',
      'Kitchener',
      'London',
      'Markham',
      'Mississauga',
      'Niagara Falls',
      'Norfolk County',
      'North Bay',
      'Orillia',
      'Oshawa',
      'Ottawa',
      'Owen Sound',
      'Pembroke',
      'Peterborough',
      'Pickering',
      'Port Colborne',
      'Prince Edward County',
      'Quinte West',
      'Richmond Hill',
      'Sarnia',
      'Sault Ste. Marie',
      'St. Catharines',
      'St. Thomas',
      'Stratford',
      'Temiskaming Shores',
      'Thorold',
      'Thunder Bay',
      'Timmins',
      'Toronto',
      'Vaughan',
      'Waterloo',
      'Welland',
      'Windsor',
      'Woodstock',
    ],
  },
  {
    value: 'Prince Edward Island',
    items: ['Charlottetown', 'Summerside'],
  },
  {
    value: 'Quebec',
    items: [
      'Acton Vale',
      'Alma',
      'Amos',
      'Amqui',
      'Baie-Comeau',
      "Baie-D'Urfé",
      'Baie-Saint-Paul',
      'Barkmere',
      'Beaconsfield',
      'Beauceville',
      'Beauharnois',
      'Beaupré',
      'Bécancour',
      'Bedford',
      'Belleterre',
      'Beloeil',
      'Berthierville',
      'Blainville',
      'Boisbriand',
      'Bois-des-Filion',
      'Bonaventure',
      'Boucherville',
      'Bromont',
      'Brossard',
      'Brownsburg-Chatham',
      'Candiac',
      'Cap-Chat',
      'Cap-Santé',
      'Carignan',
      'Carleton-sur-Mer',
      'Causapscal',
      'Chambly',
      'Chandler',
      'Chapais',
      'Charlemagne',
      'Châteauguay',
      'Château-Richer',
      'Chibougamau',
      'Clermont',
      'Coaticook',
      'Contrecoeur',
      'Cookshire-Eaton',
      'Coteau-du-Lac',
      'Côte-Saint-Luc',
      'Cowansville',
      'Crabtree',
      'Danville',
      'Daveluyville',
      'Dégelis',
      'Delson',
      'Desbiens',
      'Deux-Montagnes',
      'Disraeli',
      'Dolbeau-Mistassini',
      'Dollard-des-Ormeaux',
      'Donnacona',
      'Dorval',
      'Drummondville',
      'Dunham',
      'Duparquet',
      'East Angus',
      'Estérel',
      'Farnham',
      'Fermont',
      'Forestville',
      'Fossambault-sur-le-Lac',
      'Gaspé',
      'Gatineau',
      'Gracefield',
      'Granby',
      'Grande-Rivière',
      'Hampstead',
      'Hudson',
      'Huntingdon',
      'Joliette',
      'Kingsey Falls',
      'Kirkland',
      'La Malbaie',
      'La Pocatière',
      'La Prairie',
      'La Sarre',
      'La Tuque',
      'Lac-Brome',
      'Lac-Delage',
      'Lac-des-Aigles',
      'Lachute',
      'Lac-Mégantic',
      'Lac-Saint-Joseph',
      'Lac-Sergent',
      "L'Ancienne-Lorette",
      "L'Assomption",
      'Laval',
      'Lavaltrie',
      'Lebel-sur-Quévillon',
      "L'Épiphanie",
      'Léry',
      'Lévis',
      "L'Île-Cadieux",
      "L'Île-Dorval",
      "L'Île-Perrot",
      'Longueuil',
      'Lorraine',
      'Louiseville',
      'Macamic',
      'Magog',
      'Malartic',
      'Maniwaki',
      'Marieville',
      'Mascouche',
      'Matagami',
      'Matane',
      'McMasterville',
      'Mercier',
      'Métabetchouan--Lac-à-la-Croix',
      'Métis-sur-Mer',
      'Mirabel',
      'Mont-Joli',
      'Mont-Laurier',
      'Montmagny',
      'Montréal',
      'Montréal-Est',
      'Montréal-Ouest',
      'Mont-Royal',
      'Mont-Saint-Hilaire',
      'Mont-Tremblant',
      'Murdochville',
      'Neuville',
      'New Richmond',
      'Nicolet',
      'Normandin',
      "Notre-Dame-de-l'Île-Perrot",
      'Notre-Dame-des-Prairies',
      'Otterburn Park',
      'Paspébiac',
      'Percé',
      'Pincourt',
      'Plessisville',
      'Pohénégamook',
      'Pointe-Claire',
      'Pont-Rouge',
      'Port-Cartier',
      'Portneuf',
      'Prévost',
      'Princeville',
      'Québec',
      'Repentigny',
      'Richelieu',
      'Richmond',
      'Rigaud',
      'Rimouski',
      'Rivière-du-Loup',
      'Rivière-Rouge',
      'Roberval',
      'Rosemère',
      'Rouyn-Noranda',
      'Saguenay',
      'Saint-Amable',
      'Saint-Antonin',
      'Saint-Augustin-de-Desmaures',
      'Saint-Basile',
      'Saint-Basile-le-Grand',
      'Saint-Bruno-de-Montarville',
      'Saint-Césaire',
      'Saint-Charles-Borromée',
      'Saint-Colomban',
      'Saint-Constant',
      'Sainte-Adèle',
      'Sainte-Agathe-des-Monts',
      'Sainte-Anne-de-Beaupré',
      'Sainte-Anne-de-Bellevue',
      'Sainte-Anne-des-Monts',
      'Sainte-Anne-des-Plaines',
      'Sainte-Brigitte-de-Laval',
      'Sainte-Catherine',
      'Sainte-Catherine-de-la-Jacques-Cartier',
      'Sainte-Julie',
      'Sainte-Marguerite-du-Lac-Masson',
      'Sainte-Marie',
      'Sainte-Marthe-sur-le-Lac',
      'Sainte-Thérèse',
      'Saint-Eustache',
      'Saint-Félicien',
      'Saint-Gabriel',
      'Saint-Georges',
      'Saint-Honoré',
      'Saint-Hyacinthe',
      'Saint-Jean-sur-Richelieu',
      'Saint-Jérôme',
      'Saint-Joseph-de-Beauce',
      'Saint-Joseph-de-Sorel',
      'Saint-Lambert',
      'Saint-Lazare',
      'Saint-Lin--Laurentides',
      'Saint-Marc-des-Carrières',
      'Saint-Ours',
      'Saint-Pamphile',
      'Saint-Pascal',
      'Saint-Philippe',
      'Saint-Pie',
      'Saint-Raymond',
      'Saint-Rémi',
      'Saint-Sauveur',
      'Saint-Tite',
      'Saint-Zotique',
      'Salaberry-de-Valleyfield',
      'Schefferville',
      'Scotstown',
      'Senneterre',
      'Sept-Îles',
      'Shannon',
      'Shawinigan',
      'Sherbrooke',
      'Sorel-Tracy',
      'Stanstead',
      'Sutton',
      'Témiscaming',
      'Témiscouata-sur-le-Lac',
      'Terrebonne',
      'Thetford Mines',
      'Thurso',
      'Trois-Pistoles',
      'Trois-Rivières',
      'Valcourt',
      'Val-des-Sources',
      "Val-d'Or",
      'Varennes',
      'Vaudreuil-Dorion',
      'Victoriaville',
      'Ville-Marie',
      'Warwick',
      'Waterloo',
      'Waterville',
      'Westmount',
      'Windsor',
    ],
  },
  {
    value: 'Saskatchewan',
    items: [
      'Estevan',
      'Flin Flon',
      'Humboldt',
      'Lloydminster',
      'Martensville',
      'Meadow Lake',
      'Melfort',
      'Melville',
      'Moose Jaw',
      'North Battleford',
      'Prince Albert',
      'Regina',
      'Saskatoon',
      'Swift Current',
      'Warman',
      'Weyburn',
      'Yorkton',
    ],
  },
  {
    value: 'Yukon',
    items: ['Whitehorse'],
  },
] as const;

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const [role, setRole] = useState('Asker');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSignUp = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);

    try {
      const { error } = await supabase.from('Lorem ipsum').insert({
        Role: role,
        City: city,
        Email: email,
      });
      if (error) throw error;
      setRole('Asker');
      setCity('');
      setEmail('');
      setError(false);
    } catch (error: unknown) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={cn('flex flex-col gap-2.5 max-w-[37em]', className)}
      {...props}
    >
      <form onSubmit={handleSignUp} onInvalid={() => setError(true)}>
        <FieldGroup>
          <div className="flex flex-col items-center text-center">
            <a
              href="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center rounded-md">
                <GalleryVerticalEndIcon className="size-6" />
              </div>
              <span className="sr-only">Ask4Task</span>
            </a>
            <h1 className="leading-tighter text-3xl font-semibold tracking-tight text-balance text-primary lg:leading-[1.1] lg:font-semibold xl:text-5xl xl:tracking-tighter max-w-4xl">
              Welcome to Ask<span className="text-destructive">4</span>Task
            </h1>
            <FieldDescription className="max-w-4xl text-foreground sm:text-lg">
              Lorem ipsum dolor sit amet consectetur.
            </FieldDescription>
          </div>
          <div className="flex flex-col gap-2.5 mx-auto w-full max-w-[28em]">
            <Field>
              <RadioGroup
                defaultValue="Asker"
                className="flex flex-row"
                required
                value={role}
                onValueChange={(value) => setRole(value)}
              >
                <FieldLabel htmlFor="Asker" className="cursor-pointer">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>I’m an Asker</FieldTitle>
                      <FieldDescription className="text-xs sm:text-sm leading-[1.1]">
                        Post jobs and hire Taskers
                      </FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="Asker" id="Asker" />
                  </Field>
                </FieldLabel>
                <FieldLabel htmlFor="Tasker" className="cursor-pointer">
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>I’m a Tasker</FieldTitle>
                      <FieldDescription className="text-xs sm:text-sm leading-[1.1]">
                        Find jobs and get paid
                      </FieldDescription>
                    </FieldContent>
                    <RadioGroupItem value="Tasker" id="Tasker" />
                  </Field>
                </FieldLabel>
              </RadioGroup>
            </Field>
            <Field>
              <Combobox
                items={cities}
                value={city}
                onValueChange={(value) => setCity(value ?? '')}
              >
                <ComboboxInput
                  placeholder="Select a city"
                  aria-invalid={error && !city}
                  className="h-[3rem]"
                  required
                >
                  <InputGroupAddon>
                    <MapPin />
                  </InputGroupAddon>
                </ComboboxInput>
                <ComboboxContent>
                  <ComboboxEmpty>No cities found.</ComboboxEmpty>
                  <ComboboxList>
                    {(group, index) => (
                      <ComboboxGroup key={group.value} items={group.items}>
                        <ComboboxLabel>{group.value}</ComboboxLabel>
                        <ComboboxCollection>
                          {(item) => (
                            <ComboboxItem
                              key={item}
                              value={item}
                              className="cursor-pointer"
                            >
                              {item}
                            </ComboboxItem>
                          )}
                        </ComboboxCollection>
                        {index < cities.length - 1 && <ComboboxSeparator />}
                      </ComboboxGroup>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
            <Field>
              <InputGroup className="h-[3rem]">
                <InputGroupInput
                  id="email"
                  type="email"
                  placeholder="Email"
                  aria-invalid={error && !email}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <InputGroupAddon>
                  <MailIcon />
                </InputGroupAddon>
              </InputGroup>
            </Field>
            <Field>
              <Button type="submit" className="h-[3rem] cursor-pointer">
                {isLoading ? (
                  <>
                    <Spinner data-icon="inline-start" />
                    Signing up...
                  </>
                ) : (
                  'Sign up'
                )}
              </Button>
            </Field>
          </div>
        </FieldGroup>
      </form>
      <FieldDescription className="mx-auto w-full max-w-[28em] text-center text-xs text-muted-foreground sm:text-sm px-6 leading-[1.1]">
        By clicking continue, you agree to our{' '}
        <a href="/legal/terms-of-service">Terms of Service</a> and{' '}
        <a href="/legal/privacy-policy">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
