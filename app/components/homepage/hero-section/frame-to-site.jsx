// Signature animation: a camera viewfinder focuses, captures,
// then unfolds into a browser window: "We shoot it, then build where it lives."
// Pure CSS (see .f2s in globals.scss); static under prefers-reduced-motion.
function FrameToSite() {
  return (
    <div className="f2s" aria-hidden="true">
      <div className="f2s__stage">
        <div className="f2s__corners"><i /><i /><i /><i /></div>
        <div className="f2s__hud"><span className="f2s__rec" /> REC <b>1/250 · f2.8 · ISO 400</b></div>
        <div className="f2s__focus" />
        <div className="f2s__flash" />
        <div className="f2s__browser">
          <div className="f2s__bar"><i /><i /><i /><span>yourwedding.meremlab.dev</span></div>
          <div className="f2s__page">
            <div className="f2s__photo" />
            <div className="f2s__lines"><i /><i /><i /></div>
            <div className="f2s__grid"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <div className="f2s__caption"><span>Shoot</span><span>Build</span><span>Host</span></div>
    </div>
  );
}

export default FrameToSite;
