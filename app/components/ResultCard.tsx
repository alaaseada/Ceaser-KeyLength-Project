import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

type ResultCardProps = {
  textLabel: string
  text: string
  keyLength?: number
  highestCorrelation?: number
}

/**
 * Displays a result card with key cryptographic analysis information.
 *
 * @component
 * @param {ResultCardProps} props - The component props
 * @param {string} props.textLabel - The label for the main text content
 * @param {string} props.text - The main text content to display
 * @param {number} [props.keyLength] - Optional key length value to display
 * @param {number} [props.highestCorrelation] - Optional highest correlation value to display (will be formatted to 2 decimal places)
 * @returns {JSX.Element} A card component displaying the analysis results
 */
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
