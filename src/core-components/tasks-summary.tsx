import { Badge } from '../components/badge'
import { Text } from '../components/text'
import { useTasksList } from '../hooks/use-tasks'

export function TasksSummary() {
  const { taskList } = useTasksList()
  return (
    <>
      <div className="flex items-center gap-2">
        <Text variant="body-sm-bold" className="!text-gray-300">
          Tarefas criadas
        </Text>
        <Badge variant="secondary">{taskList.count}</Badge>
      </div>
      <div className="flex items-center gap-2">
        <Text variant="body-sm-bold" className="!text-gray-300">
          Concluídas
        </Text>
        <Badge variant="primary">
          {taskList.concluded} de {taskList.count}
        </Badge>
      </div>
    </>
  )
}
