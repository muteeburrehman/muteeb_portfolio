import { TaxDemoStage } from '../components/TaxDemoStage'
import { TaxDemoTry } from '../components/TaxDemoTry'
import { TaxIntakeBooking } from '../components/TaxIntakeBooking'
import { CheckIcon } from '../components/icons'
import { TAX_COMPARE } from '../data/taxDemo'
import { useTaxFilesFree } from '../hooks/useTaxFilesFree'
import '../styles/tax-intake.css'
import '../styles/tax-demo.css'

export function TaxDemoPage() {
  const filesFree = useTaxFilesFree()

  return (
    <div className="ti td">
      <section className="td__hero">
        <div className="wrap">
          <h1>One photo. Everything filed.</h1>
          <p>Tap the round white button on the phone to try it.</p>
          <TaxDemoStage />
          <p className="td__note">Example with made-up clients. Nothing is sent.</p>
        </div>
      </section>

      <section id="try" className="sec">
        <div className="wrap td__try">
          <div>
            <h2>Try it with the real AI</h2>
            <p className="lead">
              Send a sample form. The AI reads it, files it and emails you the same receipt your client would get.
            </p>
            <ul className="ti__list">
              <li><CheckIcon className="h-5 w-5" />Sample forms only, so no real tax data</li>
              <li><CheckIcon className="h-5 w-5" />No account needed</li>
              <li><CheckIcon className="h-5 w-5" />This demo runs in our accounts. Your setup runs in yours.</li>
            </ul>
          </div>
          <TaxDemoTry />
        </div>
      </section>

      {filesFree && <section className="sec sec--soft">
        <div className="wrap">
          <div className="sec__head"><h2>Set it up yourself, or let us do it</h2></div>
          <table className="td__compare">
            <thead><tr><td /><th scope="col">Free files<span>Until January 31</span></th><th scope="col">Done for you<span>Price before any work starts</span></th></tr></thead>
            <tbody>
              {TAX_COMPARE.map(([feature, free, paid]) => (
                <tr key={feature}><th scope="row">{feature}</th><td>{free || 'Not included'}</td><td><CheckIcon className="h-5 w-5" />{paid}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>}

      <TaxIntakeBooking />
    </div>
  )
}
