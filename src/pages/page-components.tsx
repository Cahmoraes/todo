import CheckIcon from '../assets/icons/check.svg?react'
import PencilIcon from '../assets/icons/pencil.svg?react'
import PlusIcon from '../assets/icons/plus.svg?react'
import SpinnerIcon from '../assets/icons/spinner.svg?react'
import TrashIcon from '../assets/icons/trash.svg?react'
import XIcon from '../assets/icons/x.svg?react'
import { Badge } from '../components/badge'
import { Button } from '../components/button'
import { ButtonIcon } from '../components/button-icon'
import { Card } from '../components/card'
import { Container } from '../components/container'
import { Icon } from '../components/icon'
import { InputCheckbox } from '../components/input-checkbox'
import { InputText } from '../components/input-text'
import { Skeleton } from '../components/skelleton'
import { Text } from '../components/text'

export function PageComponent() {
  return (
    <Container>
      <div className="grid gap-10">
        <div className="flex flex-col gap-2">
          <Text className="text-pink-dark">Olá mundo</Text>
          <Text className="text-green-base">Olá mundo</Text>
          <Text>Olá mundo</Text>
        </div>

        <div className="flex gap-1">
          <Icon svg={TrashIcon} className="fill-pink-base" />
          <Icon svg={CheckIcon} className="fill-pink-base" />
          <Icon svg={PencilIcon} className="fill-pink-base" />
          <Icon svg={XIcon} className="fill-pink-base" />
          <Icon svg={SpinnerIcon} className="fill-pink-base animate-spin" />
        </div>

        <div className="flex gap-1">
          <Badge variant="secondary">5</Badge>
          <Badge variant="primary">2 de 5</Badge>
          <Badge loading />
        </div>

        <div>
          <Button icon={PlusIcon}>Nova tarefa</Button>
        </div>

        <div className="flex gap-1">
          <ButtonIcon icon={TrashIcon} />
          <ButtonIcon icon={TrashIcon} variant="secondary" />
          <ButtonIcon icon={TrashIcon} variant="tertiary" />
          <ButtonIcon icon={TrashIcon} loading />
        </div>

        <div>
          <InputText />
        </div>

        <div>
          <InputCheckbox />
          <InputCheckbox loading />
        </div>

        <div>
          <Card size="md">Olá mundo</Card>
        </div>

        <div className="space-y-2">
          <Skeleton className="h-6" />
          <Skeleton className="h-6" />
          <Skeleton className="w-96 h-6" />
        </div>
      </div>
    </Container>
  )
}
