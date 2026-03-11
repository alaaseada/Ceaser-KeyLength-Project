import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

// This component is used to display the results of the Ceaser Cipher and Kasiski examination.
type ResultCardProps = {
  textLabel: string
  text: string
  keyLength?: number
  highestCorrelation?: number
}

const ResultCard = ({
  textLabel,
  text,
  keyLength,
  highestCorrelation,
}: ResultCardProps) => {
  return (
    <Card className="w-full my-3 rounded-md border bg-transparent text-left">
      <CardHeader>
        <CardTitle>Result</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          {keyLength !== undefined && (
            <p className="mb-2">
              <strong>Key Length: </strong>
              {keyLength}
            </p>
          )}
          {highestCorrelation !== undefined && (
            <p className="mb-2">
              <strong>Highest Correlation: </strong>
              {highestCorrelation.toFixed(2)}
            </p>
          )}
          <p>
            <strong>{textLabel}: </strong>
            <br />
            {text}
          </p>
        </CardDescription>
      </CardContent>
    </Card>
  )
}

export default ResultCard
